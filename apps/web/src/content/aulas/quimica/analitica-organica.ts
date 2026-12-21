import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const equilibrioQuimico: Lesson = {
  slug: "equilibrio-quimico",
  title: "Equilíbrio Químico",
  summary: "Constante de equilíbrio, Le Chatelier, pH, ácidos e bases fracos, tampão e Kps.",
  goals: [
    "Escrever e calcular Kc e Kp",
    "Prever deslocamentos pelo princípio de Le Chatelier",
    "Calcular pH de ácidos e bases fortes, fracos e de tampões",
    "Usar o Kps para solubilidade e precipitação",
  ],
  sections: [
    {
      id: "constante",
      title: "Equilíbrio dinâmico e constante Kc / Kp",
      blocks: [
        {
          type: "text",
          text: r`Nem toda reação química segue até consumir 100% dos reagentes. Em uma **reação reversível**, enquanto os reagentes se transformam em produtos (reação direta), os produtos também se reconvertem em reagentes (reação inversa). O **equilíbrio químico** é atingido quando as velocidades desses dois sentidos se igualam e as concentrações de todos os participantes passam a ficar constantes.`,
        },
        {
          type: "intuition",
          title: "Equilíbrio dinâmico não significa reação parada",
          text: r`Imagine duas pessoas passando água de um balde para o outro sem parar. Quando as duas passam a transferir exatamente o mesmo volume por segundo, o nível de água em cada balde para de mudar — não porque o trabalho parou, mas porque as taxas de ida e volta ficaram iguais. No equilíbrio, $v_{\text{direta}} = v_{\text{inversa}}$, mas as concentrações dos reagentes e produtos não precisam ser iguais entre si.`,
        },
        {
          type: "formula",
          title: "Constantes de equilíbrio: Kc e Kp",
          text: r`Para a reação genérica $a\mathrm{A}+b\mathrm{B}\rightleftharpoons c\mathrm{C}+d\mathrm{D}$, a constante em termos de concentrações molares ($K_c$) vale: $$K_c=\frac{[\mathrm{C}]^c[\mathrm{D}]^d}{[\mathrm{A}]^a[\mathrm{B}]^b}.$$ Quando há gases, também podemos escrever em pressões parciais ($K_p$), ligadas por: $$K_p=K_c(RT)^{\Delta n},$$ onde $\Delta n = (\text{mols de gás nos produtos}) - (\text{mols de gás nos reagentes})$ e $R$ é a constante dos gases.`,
        },
        {
          type: "list",
          items: [
            r`**Sólidos e líquidos puros não entram** na expressão de $K_c$ ou $K_p$, pois suas concentrações (densidades) são constantes e já ficam embutidas no valor de $K$. Entram apenas gases ($\mathrm{g}$) e espécies dissolvidas em solução ($\mathrm{aq}$).`,
            r`**Interpretando o tamanho de $K$:** se $K \gg 1$, o numerador domina e os **produtos** predominam no equilíbrio; se $K \ll 1$, o denominador domina e os **reagentes** predominam.`,
            r`**Quando $K_p = K_c$?** Se o número de mols gasosos não muda ($\Delta n = 0$), então $(RT)^0 = 1$ e $K_p = K_c$.`,
          ],
        },
        {
          type: "compare",
          title: "Para onde a reação está indo? Quociente reacional (Q) vs. K",
          left: {
            label: "Fora do equilíbrio (Q ≠ K)",
            tone: "neutral",
            items: [
              r`**$Q < K$:** há poucos produtos em relação aos reagentes. A reação anda para a **direita** (forma mais produto) até $Q$ subir para $K$.`,
              r`**$Q > K$:** há excesso de produtos. A reação anda para a **esquerda** (consome produto e regenera reagente) até $Q$ cair para $K$.`,
            ],
          },
          right: {
            label: "No equilíbrio (Q = K)",
            tone: "good",
            items: [
              r`O quociente reacional $Q$ tem a mesma fórmula de $K$, mas usa concentrações de **qualquer instante**.`,
              r`Quando $Q = K$, $v_{\text{direta}}=v_{\text{inversa}}$ e o sistema atingiu o equilíbrio.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como resolver problemas de equilíbrio (tabela I-V-E)",
          steps: [
            r`Monte uma tabela com três linhas: **Início – Variação – Equilíbrio** (em $\text{mol/L}$ ou pressões parciais).`,
            r`Chame de $x$ a quantidade que reage por unidade estequiométrica e preencha a linha **Variação** respeitando os coeficientes da equação balanceada ($-ax$, $-bx$, $+cx$, $+dx$).`,
            r`Some Início + Variação para obter a linha **Equilíbrio**, substitua na expressão de $K_c$ (ou $K_p$) e resolva para $x$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando concentrações no equilíbrio",
          open: true,
          statement: r`Na reação $\mathrm{H_2(g)+I_2(g)\rightleftharpoons 2HI(g)}$ ($K_c=64$), colocam-se inicialmente $1{,}0\text{ mol/L}$ de $\mathrm{H_2}$ e $1{,}0\text{ mol/L}$ de $\mathrm{I_2}$ em um recipiente sem $\mathrm{HI}$. Quais são as concentrações no equilíbrio?`,
          understand: r`Como inicialmente $[\mathrm{HI}]_0=0$, temos $Q=0<K_c$, então a reação avança para a direita. Montamos a tabela I-V-E usando a estequiometria $1:1:2$.`,
          steps: [
            r`**Início:** $[\mathrm{H_2}]=1{,}0$, $[\mathrm{I_2}]=1{,}0$ e $[\mathrm{HI}]=0$ (em $\text{mol/L}$).`,
            r`**Variação ($1:1:2$):** se consomem $x\text{ mol/L}$ de $\mathrm{H_2}$ e $x\text{ mol/L}$ de $\mathrm{I_2}$, formam-se $2x\text{ mol/L}$ de $\mathrm{HI}$.`,
            r`**Equilíbrio:** $[\mathrm{H_2}]=1-x$, $[\mathrm{I_2}]=1-x$ e $[\mathrm{HI}]=2x$.`,
            r`**Substitua na expressão de $K_c$:** $$\frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} = \frac{(2x)^2}{(1-x)(1-x)} = 64 \implies \left(\frac{2x}{1-x}\right)^2 = 64.$$`,
            r`**Tire a raiz quadrada positiva** (já que $0<x<1$): $$\frac{2x}{1-x}=8 \implies 2x = 8-8x \implies 10x = 8 \implies x = 0{,}8\text{ mol/L}.$$`,
            r`**Calcule as concentrações finais:** $[\mathrm{HI}]=2(0{,}8)=1{,}6\text{ mol/L}$ e $[\mathrm{H_2}]=[\mathrm{I_2}]=1-0{,}8=0{,}2\text{ mol/L}$.`,
          ],
          answer: r`$[\mathrm{HI}]=1{,}6\text{ mol/L}$; $[\mathrm{H_2}]=[\mathrm{I_2}]=0{,}2\text{ mol/L}$`,
          pitfalls: [
            r`Esquecer de elevar $[\mathrm{HI}]$ ao quadrado na expressão de $K_c$ ou esquecer do fator $2$ na tabela I-V-E.`,
            r`Incluir sólidos puros na fórmula de $K_c$ em equilíbrios heterogêneos.`,
          ],
          takeaway: r`Quando numerador e denominador aparecem ao quadrado, tirar a raiz quadrada dos dois lados evita resolver uma equação do 2º grau.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Equilíbrio heterogêneo e conversão entre Kc e Kp",
          open: true,
          statement: r`Para a decomposição térmica $\mathrm{CaCO_3(s)\rightleftharpoons CaO(s)+CO_2(g)}$, escreva a expressão de $K_c$ e descubra quanto vale $\Delta n$ na relação $K_p=K_c(RT)^{\Delta n}$.`,
          understand: r`Em equilíbrios heterogêneos, precisamos filtrar primeiro os estados físicos: sólidos puros ficam de fora tanto de $K_c$ quanto da contagem de mols gasosos $\Delta n$.`,
          steps: [
            r`**Elimine os sólidos puros:** $\mathrm{CaCO_3(s)}$ e $\mathrm{CaO(s)}$ têm concentração constante, então não entram em $K_c$. Sobra apenas o gás $\mathrm{CO_2}$ nos produtos: $$K_c=[\mathrm{CO_2}].$$`,
            r`**Conte os mols de gás de cada lado:** nos reagentes não há gás ($n_{\text{reag}}=0$); nos produtos há $1$ mol de $\mathrm{CO_2(g)}$ ($n_{\text{prod}}=1$).`,
            r`**Calcule $\Delta n$:** $$\Delta n = n_{\text{prod}} - n_{\text{reag}} = 1 - 0 = 1 \implies K_p = K_c(RT)^1.$$`,
          ],
          answer: r`$K_c=[\mathrm{CO_2}]$ e $\Delta n=1$ ($K_p=K_cRT$)`,
          takeaway: r`Na expressão de $K$ e na contagem de $\Delta n$, ignore completamente sólidos e líquidos puros.`,
        },
      ],
    },
    {
      id: "le-chatelier",
      title: "Princípio de Le Chatelier",
      blocks: [
        {
          type: "text",
          text: r`Se um sistema em equilíbrio sofre uma perturbação externa (mudança de concentração, pressão ou temperatura), ele reage no sentido que **ameniza** essa perturbação até atingir um novo estado de equilíbrio.`,
        },
        {
          type: "intuition",
          title: "A lógica da compensação",
          text: r`Pense no sistema como alguém que resiste às mudanças: se você adiciona um participante, ele tenta gastá-lo; se você aperta o volume, ele foge para onde os gases ocupam menos espaço; se você esquenta, ele tenta absorver calor.`,
        },
        {
          type: "list",
          items: [
            r`**Concentração:** adicionar um participante desloca o equilíbrio para o lado que o **consome**; retirar um participante desloca para o lado que o **repõe**. (Adicionar ou retirar um sólido puro não altera sua concentração, logo não desloca!)`,
            r`**Pressão e volume (só gases):** aumentar a pressão (diminuindo o volume) desloca para o lado com **menor número de mols gasosos**. Se os dois lados tiverem a mesma quantidade de mols de gás, mudar a pressão não desloca.`,
            r`**Temperatura:** aquecer favorece o sentido **endotérmico** ($\Delta H>0$, que absorve calor); resfriar favorece o sentido **exotérmico** ($\Delta H<0$, que libera calor).`,
            r`**Catalisador:** acelera igualmente as reações direta e inversa. Ele faz o sistema atingir o equilíbrio **mais rápido**, mas **não desloca** a composição de equilíbrio nem altera $K$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Prevendo quatro perturbações de uma vez",
          open: true,
          statement: r`Na produção de metanol $\mathrm{CO(g)+2H_2(g)\rightleftharpoons CH_3OH(g)}$ ($\Delta H=-90\text{ kJ/mol}$), o que acontece com a quantidade de $\mathrm{CH_3OH}$ ao: (a) injetar mais $\mathrm{CO}$; (b) reduzir o volume do reator pela metade; (c) aquecer o reator; (d) adicionar catalisador?`,
          understand: r`Analisamos cada perturbação separadamente pela lógica de compensação de Le Chatelier, lembrando que $\Delta H<0$ indica sentido direto exotérmico (e inverso endotérmico).`,
          steps: [
            r`**(a) Injetar $\mathrm{CO}$:** aumenta a concentração de um reagente; o sistema consome o excesso deslocando para a **direita** $\to$ forma **mais** $\mathrm{CH_3OH}$.`,
            r`**(b) Reduzir o volume (aumenta a pressão):** há $1+2=3$ mols de gás nos reagentes contra $1$ mol de gás nos produtos. O equilíbrio foge para o lado de menor volume gasoso (**direita**) $\to$ **mais** $\mathrm{CH_3OH}$.`,
            r`**(c) Aquecer o reator:** aquecer favorece o sentido endotérmico (o inverso, já que o direto libera calor). O equilíbrio volta para a **esquerda** $\to$ **menos** $\mathrm{CH_3OH}$ (e $K$ diminui).`,
            r`**(d) Adicionar catalisador:** acelera ida e volta na mesma proporção $\to$ quantidade de $\mathrm{CH_3OH}$ **não muda** (só chega mais depressa ao equilíbrio).`,
          ],
          answer: r`(a) aumenta; (b) aumenta; (c) diminui; (d) não muda`,
        },
        {
          type: "warning",
          text: r`A **temperatura** é a **única** perturbação que muda o valor numérico da constante $K$. Mudar concentração, pressão ou usar catalisador não altera $K$ — na mesma temperatura, a razão final volta ao mesmo valor.`,
        },
        {
          type: "checkpoint",
          question: r`Na síntese da amônia $\mathrm{N_2(g)+3H_2(g)\rightleftharpoons 2NH_3(g)}$ ($\Delta H<0$, exotérmica), qual alteração desloca o equilíbrio para produzir mais $\mathrm{NH_3}$ **e** aumenta o valor de $K$?`,
          options: [
            {
              label: r`Aumentar a pressão do recipiente`,
              feedback: r`Aumentar a pressão desloca para a direita (pois $2 < 4$ mols de gás) e gera mais $\mathrm{NH_3}$, mas não muda o valor de $K$.`,
            },
            {
              label: r`Diminuir a temperatura do sistema`,
              correct: true,
              feedback: r`Exato! Como a reação direta é exotérmica ($\Delta H<0$), resfriar favorece esse sentido, aumenta a formação de $\mathrm{NH_3}$ e ainda aumenta $K$.`,
            },
            {
              label: r`Adicionar um catalisador`,
              feedback: r`Catalisador apenas encurta o tempo até o equilíbrio: não desloca o sistema nem altera $K$.`,
            },
          ],
        },
      ],
    },
    {
      id: "acido-base",
      title: "pH, ácidos e bases fracos e tampão",
      blocks: [
        {
          type: "text",
          text: r`Em solução aquosa, a própria água se autoioniza fracamente ($\mathrm{H_2O\rightleftharpoons H^++OH^-}$). A $25\,^\circ\mathrm{C}$, o produto iônico da água vale $K_w = [\mathrm{H^+}][\mathrm{OH^-}] = 10^{-14}$, o que dá origem às escalas logarítmicas de $\mathrm{pH}$ e $\mathrm{pOH}$.`,
        },
        {
          type: "formula",
          title: "Escala de pH e pOH (a 25 °C)",
          text: r`$$\mathrm{pH}=-\log[\mathrm{H^+}], \qquad \mathrm{pOH}=-\log[\mathrm{OH^-}], \qquad \mathrm{pH}+\mathrm{pOH}=14$$ Cada $1$ unidade de $\mathrm{pH}$ a menos significa uma solução **$10$ vezes mais ácida** (maior $[\mathrm{H^+}]$). Em $25\,^\circ\mathrm{C}$, meio neutro tem $\mathrm{pH}=7$; ácido, $\mathrm{pH}<7$; básico, $\mathrm{pH}>7$.`,
        },
        {
          type: "warning",
          text: r`Quando o problema der uma **base** ($\mathrm{NaOH}$, $\mathrm{NH_3}$), o cálculo inicial fornece $[\mathrm{OH^-}]$ e $\mathrm{pOH}$. **Não pare no $\mathrm{pOH}$!** Faça $\mathrm{pH}=14-\mathrm{pOH}$ para dar a resposta certa (em bases, o $\mathrm{pH}$ a $25\,^\circ\mathrm{C}$ é maior que $7$).`,
        },
        {
          type: "compare",
          title: "Ácido/base forte vs. Ácido/base fraco",
          left: {
            label: "Forte (ionização ~100%)",
            tone: "good",
            items: [
              r`Exemplos: $\mathrm{HCl}$, $\mathrm{HNO_3}$, $\mathrm{HBr}$, $\mathrm{NaOH}$, $\mathrm{KOH}$.`,
              r`Toda a concentração inicial $C$ vira íons: para ácido forte monoprótico, $[\mathrm{H^+}]=C$; para base forte como $\mathrm{NaOH}$, $[\mathrm{OH^-}]=C$.`,
            ],
          },
          right: {
            label: "Fraco (ionização parcial, tem Ka ou Kb)",
            tone: "neutral",
            items: [
              r`Exemplos: ácido acético ($\mathrm{CH_3COOH}$), $\mathrm{HF}$, amônia ($\mathrm{NH_3}$).`,
              r`Ioniza pouco: $[\mathrm{H^+}]\approx\sqrt{K_a\,C}$ para ácido fraco e $[\mathrm{OH^-}]\approx\sqrt{K_b\,C}$ para base fraca (válido quando o grau de ionização $\alpha=\frac{[\mathrm{H^+}]}{C}<5\%$).`,
            ],
          },
        },
        {
          type: "intuition",
          title: "De onde sai a raiz quadrada √(Ka·C)?",
          text: r`Não é mágica: vem da mesma tabela I-V-E! Para um ácido fraco $\mathrm{HA\rightleftharpoons H^++A^-}$ partindo de concentração $C$, formam-se $x$ de $\mathrm{H^+}$ e $x$ de $\mathrm{A^-}$, restando $C-x$ de $\mathrm{HA}$. Logo $K_a=\frac{x^2}{C-x}$. Como $K_a$ é pequeno, $x$ é minúsculo frente a $C$ ($C-x\approx C$), sobrando $K_a\approx\frac{x^2}{C}\implies x\approx\sqrt{K_a C}$.`,
        },
        {
          type: "text",
          text: r`Para qualquer **par ácido-base conjugado** (como ácido acético e íon acetato), quanto mais forte é o ácido, mais fraca é sua base conjugada, pois seus equilíbrios estão ligados por $K_a\cdot K_b=K_w=10^{-14}$ (ou $\mathrm{p}K_a+\mathrm{p}K_b=14$).`,
        },
        {
          type: "formula",
          title: "Solução-tampão (Equação de Henderson-Hasselbalch)",
          text: r`Um **tampão** mistura um ácido fraco ($\mathrm{HA}$) com sua base conjugada ($\mathrm{A^-}$, vinda de um sal) em concentrações comparáveis, resistindo a variações bruscas de $\mathrm{pH}$: $$\mathrm{pH}=\mathrm{p}K_a+\log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]},$$ onde $\mathrm{p}K_a=-\log K_a$. Quando $[\mathrm{A^-}]=[\mathrm{HA}]$, o logaritmo zera e $\mathrm{pH}=\mathrm{p}K_a$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — pH de ácido fraco puro e de solução-tampão",
          open: true,
          statement: r`Para o ácido acético ($K_a=1{,}8\times10^{-5}$, $\mathrm{p}K_a=4{,}74$), calcule o $\mathrm{pH}$ de: (a) uma solução $0{,}10\text{ mol/L}$ do ácido puro; (b) um tampão com $0{,}10\text{ mol/L}$ de ácido acético e $0{,}20\text{ mol/L}$ de acetato de sódio (dado $\log 2\approx 0{,}30$).`,
          understand: r`Em (a), só há ácido fraco em água, então usamos $[\mathrm{H^+}]\approx\sqrt{K_a\,C}$. Em (b), ácido fraco e base conjugada estão juntos em solução, então aplicamos diretamente Henderson-Hasselbalch.`,
          steps: [
            r`**Item (a) — ácido fraco puro:** $$[\mathrm{H^+}]\approx\sqrt{K_a\,C}=\sqrt{1{,}8\times10^{-5}\cdot 0{,}10}=\sqrt{1{,}8\times10^{-6}}\approx 1{,}34\times10^{-3}\text{ mol/L}.$$ (Conferindo: $\alpha=\frac{1{,}34\times10^{-3}}{0{,}10}\approx 1{,}3\%<5\%$, logo a aproximação é válida.)`,
            r`**Calcule o pH em (a):** $$\mathrm{pH}=-\log(1{,}34\times10^{-3})=3-\log(1{,}34)\approx 2{,}87.$$`,
            r`**Item (b) — tampão:** com $[\mathrm{HA}]=0{,}10\text{ mol/L}$ e $[\mathrm{A^-}]=0{,}20\text{ mol/L}$: $$\mathrm{pH}=4{,}74+\log\frac{0{,}20}{0{,}10}=4{,}74+\log 2\approx 4{,}74+0{,}30=5{,}04.$$`,
          ],
          answer: r`(a) $\mathrm{pH}\approx 2{,}87$; (b) $\mathrm{pH}\approx 5{,}04$`,
          takeaway: r`No tampão, ter mais base conjugada ($[\mathrm{A^-}]/[\mathrm{HA}]>1$) eleva o $\mathrm{pH}$ acima de $\mathrm{p}K_a$; ter mais ácido o empurra para baixo.`,
        },
      ],
    },
    {
      id: "kps",
      title: "Produto de solubilidade (Kps)",
      blocks: [
        {
          type: "text",
          text: r`Mesmo sais considerados "insolúveis" em água, como $\mathrm{AgCl}$, dissolvem-se em quantidade minúscula até atingir um equilíbrio heterogêneo entre o sólido no fundo e os íons em solução. Como o sólido puro não entra na constante, a expressão fica sendo apenas o produto das concentrações dos íons — o **produto de solubilidade ($K_{ps}$)**.`,
        },
        {
          type: "formula",
          title: "Relação entre Kps e solubilidade molar (s)",
          text: r`Chamando de $s$ a **solubilidade molar** ($\text{mol/L}$ do sal que se dissolve em água pura):
- Para sal $1:1$, como $\mathrm{AgCl(s)\rightleftharpoons Ag^++Cl^-}$: $$K_{ps}=[\mathrm{Ag^+}][\mathrm{Cl^-}]=s\cdot s=s^2.$$
- Para sal $2:1$, como $\mathrm{Ag_2CrO_4(s)\rightleftharpoons 2Ag^++CrO_4^{2-}}$: $$K_{ps}=[\mathrm{Ag^+}]^2[\mathrm{CrO_4^{2-}}]=(2s)^2\cdot s=4s^3.$$`,
        },
        {
          type: "intuition",
          title: "Atenção ao (2s)²",
          text: r`Cada mol de $\mathrm{Ag_2CrO_4}$ que se dissolve libera **dois** mols de $\mathrm{Ag^+}$, portanto $[\mathrm{Ag^+}]=2s$. Esse $2$ entra **dentro** dos parênteses antes de elevar ao quadrado do coeficiente: $(2s)^2=4s^2$, que multiplicado por $s$ resulta em $4s^3$.`,
        },
        {
          type: "compare",
          title: "Vai precipitar? Compare o quociente iônico Q com Kps",
          left: {
            label: "Q ≤ Kps (sem precipitado)",
            tone: "neutral",
            items: [
              r`**$Q < K_{ps}$:** solução insaturada; ainda cabem mais íons dissolvidos.`,
              r`**$Q = K_{ps}$:** solução exatamente saturada, no limite do equilíbrio.`,
            ],
          },
          right: {
            label: "Q > Kps (precipita!)",
            tone: "bad",
            items: [
              r`A solução está supersaturada logo após misturar as soluções.`,
              r`O excesso de íons **precipita** como sólido até o produto iônico cair de volta para $K_{ps}$.`,
            ],
          },
        },
        {
          type: "text",
          text: r`Outro efeito fundamental é o **efeito do íon comum**: se você tenta dissolver $\mathrm{AgCl}$ em uma solução que já contém $\mathrm{NaCl}$ (ou seja, já tem bastante $\mathrm{Cl^-}$), pelo princípio de Le Chatelier o equilíbrio $\mathrm{AgCl(s)\rightleftharpoons Ag^++Cl^-}$ é empurrado para a esquerda. A solubilidade $s$ do sal **cai drasticamente**, embora o valor de $K_{ps}$ permaneça o mesmo.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 5 — Solubilidade em água pura vs. com íon comum",
          open: true,
          statement: r`Sabendo que $K_{ps}(\mathrm{AgCl})=1{,}8\times 10^{-10}$, calcule a solubilidade molar do $\mathrm{AgCl}$: (a) em água pura; (b) em uma solução de $\mathrm{NaCl}\;0{,}10\text{ mol/L}$.`,
          understand: r`Em água pura, os dois íons vêm exclusivamente do $\mathrm{AgCl}$ ($[\mathrm{Ag^+}]=[\mathrm{Cl^-}]=s$). Em $\mathrm{NaCl}\;0{,}10\text{ mol/L}$, o $\mathrm{Cl^-}$ vindo do $\mathrm{NaCl}$ já é enorme perto de $s$, então aproximamos $[\mathrm{Cl^-}]=0{,}10+s\approx 0{,}10$.`,
          steps: [
            r`**Item (a) — água pura:** $$K_{ps}=s^2=1{,}8\times 10^{-10} \implies s=\sqrt{1{,}8\times 10^{-10}}\approx 1{,}34\times 10^{-5}\text{ mol/L}.$$`,
            r`**Item (b) — com íon comum $\mathrm{Cl^-}$:** substituindo $[\mathrm{Ag^+}]=s$ e $[\mathrm{Cl^-}]\approx 0{,}10$: $$s\cdot 0{,}10 = 1{,}8\times 10^{-10} \implies s=\frac{1{,}8\times 10^{-10}}{0{,}10}=1{,}8\times 10^{-9}\text{ mol/L}.$$`,
            r`**Compare os resultados:** o íon comum reduziu a solubilidade de $1{,}34\times 10^{-5}$ para $1{,}8\times 10^{-9}\text{ mol/L}$ — quase **$7.500$ vezes menor**!`,
          ],
          answer: r`(a) $1{,}34\times 10^{-5}\text{ mol/L}$; (b) $1{,}8\times 10^{-9}\text{ mol/L}$`,
        },
        {
          type: "checkpoint",
          question: r`Um sal pouco solúvel de fórmula $\mathrm{MX_2}$ dissocia-se segundo $\mathrm{MX_2(s)\rightleftharpoons M^{2+}(aq)+2X^-(aq)}$. Qual é a expressão de $K_{ps}$ em função de sua solubilidade molar $s$ em água pura?`,
          options: [
            {
              label: r`$K_{ps}=2s^3$`,
              feedback: r`Quase! Você colocou $[\mathrm{X^-}]=2s$, mas esqueceu de elevar o número $2$ também ao quadrado: $(2s)^2=4s^2$.`,
            },
            {
              label: r`$K_{ps}=4s^3$`,
              correct: true,
              feedback: r`Isso mesmo! Temos $[\mathrm{M^{2+}}]=s$ e $[\mathrm{X^-}]=2s$, logo $K_{ps}=s\cdot(2s)^2=4s^3$.`,
            },
            {
              label: r`$K_{ps}=s^2$`,
              feedback: r`$s^2$ vale apenas para sais $1:1$ (como $\mathrm{AgCl}$). Aqui há $1$ íon $\mathrm{M^{2+}}$ e $2$ íons $\mathrm{X^-}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Escreva $K_c$ de $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$.`, r`Produtos sobre reagentes, com expoentes.`, [r`$\frac{[\mathrm{NH_3}]^2}{[\mathrm{N_2}][\mathrm{H_2}]^3}$.`], r`$K_c=\frac{[\mathrm{NH_3}]^2}{[\mathrm{N_2}][\mathrm{H_2}]^3}$`),
      ex(r`pH de $\mathrm{HCl}$ $0{,}01$ mol/L.`, r`Ácido forte.`, [r`$-\log10^{-2}$.`], r`$2$`),
      ex(r`pH de $\mathrm{NaOH}$ $0{,}001$ mol/L.`, r`pOH primeiro.`, [r`$\mathrm{pOH}=3$.`], r`$11$`),
      ex(r`Sólidos entram na expressão de $K$?`, r`Concentração constante.`, [r`Não.`], r`Não`),
      ex(r`$K=10^{10}$: o que predomina no equilíbrio?`, r`$K$ grande.`, [r`Produtos.`], r`Os produtos`),
    ],
    [
      ex(r`$\mathrm{H_2+I_2\rightleftharpoons2HI}$ com $[\mathrm{H_2}]=[\mathrm{I_2}]=0{,}1$ e $[\mathrm{HI}]=0{,}8$. Calcule $K_c$.`, r`Expressão.`, [r`$\frac{0{,}64}{0{,}01}$.`], r`$64$`),
      ex(r`No equilíbrio $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$, para onde desloca ao adicionar $\mathrm{N_2}$? E ao aumentar a pressão?`, r`Le Chatelier.`, [r`Consome o $\mathrm{N_2}$: direita. Pressão: lado com menos mols de gás ($2<4$): direita.`], r`Para a direita nos dois casos`),
      ex(r`pH de ácido acético $0{,}1$ mol/L, $K_a=1{,}8\times10^{-5}$.`, r`$[\mathrm{H^+}]\approx\sqrt{K_aC}$.`, [r`$\sqrt{1{,}8\times10^{-6}}\approx1{,}34\times10^{-3}$.`], r`$\approx2{,}87$`),
      ex(r`Solubilidade do $\mathrm{AgCl}$ ($K_{ps}=1{,}8\times10^{-10}$).`, r`$s^2=K_{ps}$.`, [r`$\sqrt{1{,}8\times10^{-10}}$.`], r`$\approx1{,}34\times10^{-5}$ mol/L`),
      ex(r`Numa reação exotérmica em equilíbrio, o que acontece ao aquecer?`, r`Favorece o endotérmico.`, [r`Desloca para os reagentes e $K$ diminui.`], r`Desloca para a esquerda; $K$ diminui`),
    ],
    [
      ex(r`$\mathrm{H_2+I_2\rightleftharpoons2HI}$, $K=64$, partindo de $1$ mol/L de cada reagente. Concentrações no equilíbrio?`, r`$\frac{2x}{1-x}=8$.`, [r`$x=0{,}8$.`], r`$[\mathrm{HI}]=1{,}6$; $[\mathrm{H_2}]=[\mathrm{I_2}]=0{,}2$`),
      ex(r`Tampão com ácido acético e acetato, ambos $0{,}1$ mol/L ($\mathrm{p}K_a=4{,}74$). pH? E com o acetato a $0{,}2$?`, r`Henderson-Hasselbalch.`, [r`$\log1=0$; $\log2\approx0{,}30$.`], r`$4{,}74$ e $5{,}04$`),
      ex(r`Como se relacionam $K_p$ e $K_c$?`, r`Mols de gás.`, [r`$K_p=K_c(RT)^{\Delta n}$, com $\Delta n$ = mols de gás dos produtos menos dos reagentes.`], r`$K_p=K_c(RT)^{\Delta n}$`),
      ex(r`Solubilidade do $\mathrm{AgCl}$ em $\mathrm{NaCl}$ $0{,}1$ mol/L.`, r`Íon comum: $[\mathrm{Cl^-}]\approx0{,}1$.`, [r`$s=\frac{1{,}8\times10^{-10}}{0{,}1}$.`], r`$1{,}8\times10^{-9}$ mol/L (bem menor que em água)`),
      ex(r`$K_b$ do acetato, sabendo $K_a=1{,}8\times10^{-5}$.`, r`$K_aK_b=K_w$.`, [r`$\frac{10^{-14}}{1{,}8\times10^{-5}}$.`], r`$\approx5{,}6\times10^{-10}$`),
    ],
    [
      ex(r`Misturam-se soluções que ficam com $[\mathrm{Ag^+}]=[\mathrm{Cl^-}]=10^{-4}$ mol/L. Precipita $\mathrm{AgCl}$?`, r`Compare $Q$ com $K_{ps}$.`, [r`$Q=10^{-8}>1{,}8\times10^{-10}$.`], r`Sim`),
      ex(r`Grau de ionização do ácido acético $0{,}1$ mol/L.`, r`$\alpha=\frac{[\mathrm{H^+}]}{C}$.`, [r`$\frac{1{,}34\times10^{-3}}{0{,}1}$.`], r`$\approx1{,}3\%$`),
      ex(r`A solubilidade do $\mathrm{Ag_2CrO_4}$ é $6{,}5\times10^{-5}$ mol/L. Calcule o $K_{ps}$.`, r`$K_{ps}=4s^3$.`, [r`$4\cdot(6{,}5\times10^{-5})^3=4\cdot2{,}75\times10^{-13}$.`], r`$\approx1{,}1\times10^{-12}$`),
      ex(r`pH de $\mathrm{NH_3}$ $0{,}1$ mol/L, $K_b=1{,}8\times10^{-5}$.`, r`$[\mathrm{OH^-}]\approx\sqrt{K_bC}$.`, [r`$1{,}34\times10^{-3}$; $\mathrm{pOH}\approx2{,}87$.`], r`$\approx11{,}13$`),
      ex(r`$Q>K$: para que lado a reação anda?`, r`Excesso de produtos.`, [r`Precisa consumir produtos.`], r`Para a esquerda`),
    ],
  ],
  moreTopics: [],
};

export const analises: Lesson = {
  slug: "analises",
  title: "Análises",
  summary: "Volumetria (titulações) e gravimetria: padrões, indicadores e cálculos.",
  goals: [
    "Fazer cálculos de titulação ácido-base",
    "Escolher indicadores e entender o ponto de equivalência",
    "Padronizar soluções com padrão primário",
    "Fazer cálculos gravimétricos e de outras volumetrias",
  ],
  sections: [
    {
      id: "volumetria",
      title: "Volumetria e titulações",
      blocks: [
        {
          type: "text",
          text: r`Na análise quantitativa clássica, o objetivo é descobrir **quanto** de um analito existe numa amostra. Na **volumetria (titulação)**, fazemos isso medindo com precisão o **volume** de uma solução de concentração conhecida necessário para reagir completamente com a amostra.`,
        },
        {
          type: "intuition",
          title: "Quem é quem na bancada",
          text: r`Na **bureta** vai o **titulante** (a solução de concentração conhecida que você vai gotejando). No **erlenmeyer** fica o **titulado** (a amostra de concentração desconhecida), junto com algumas gotas de **indicador**. Quando a cor muda, você fecha a torneira e lê o volume gasto na bureta.`,
        },
        {
          type: "compare",
          title: "Ponto de equivalência vs. Ponto final",
          left: {
            label: "Ponto de equivalência (teórico)",
            tone: "neutral",
            items: [
              r`Momento exato em que os mols adicionados de titulante atingem a proporção estequiométrica da reação.`,
              r`É o ponto usado nos cálculos de concentração.`,
            ],
          },
          right: {
            label: "Ponto final (experimental)",
            tone: "good",
            items: [
              r`Momento em que o indicador muda de cor (ou um sensor acusa a viragem) e você para a titulação.`,
              r`A diferença entre os dois gera o **erro de titulação**; por isso o indicador deve virar bem perto do pH de equivalência.`,
            ],
          },
        },
        {
          type: "formula",
          title: "A equação-mãe da titulação",
          text: r`Todo cálculo volumétrico sai da estequiometria em **mols**. Para $a\,\mathrm{A} + b\,\mathrm{B} \to \text{produtos}$: $$\frac{n_{\mathrm{A}}}{a}=\frac{n_{\mathrm{B}}}{b}, \qquad \text{com } n = M \cdot V\text{ (volume em litros)}.$$ Só quando a proporção é $1:1$ (como $\mathrm{HCl}+\mathrm{NaOH}$) isso se reduz a $M_aV_a=M_bV_b$. Para $\mathrm{H_2SO_4+2NaOH}$, cada mol de ácido consome $2$ mols de base, logo $n_{\mathrm{NaOH}}=2\,n_{\mathrm{H_2SO_4}}$.`,
        },
        {
          type: "recipe",
          title: "Roteiro para resolver qualquer cálculo de titulação",
          steps: [
            r`**Escreva a reação balanceada** entre titulante e titulado para descobrir a proporção $a:b$.`,
            r`**Calcule os mols do titulante gastos:** $n_{\text{titulante}} = M_{\text{titulante}}\cdot V_{\text{titulante}}$ (sempre passe $\text{mL}$ para $\text{L}$!).`,
            r`**Converta em mols do analito** pela razão estequiométrica $\dfrac{n_{\text{analito}}}{a}=\dfrac{n_{\text{titulante}}}{b}$.`,
            r`**Divida pelo volume da amostra** (para achar $\text{mol/L}$) ou multiplique pela massa molar (para achar massa, $\text{g/L}$ ou pureza $\%$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Concentração de ácido acético no vinagre",
          open: true,
          statement: r`Uma alíquota de $10{,}0\text{ mL}$ de vinagre consome $20{,}0\text{ mL}$ de $\mathrm{NaOH}$ $0{,}50\text{ mol/L}$ até a viragem. Qual é a concentração de ácido acético ($\mathrm{CH_3COOH}$, $M=60\text{ g/mol}$) em $\text{mol/L}$ e em $\text{g/L}$?`,
          understand: r`A reação $\mathrm{CH_3COOH+NaOH\to CH_3COONa+H_2O}$ tem estequiometria $1:1$. Calculamos quantos mols de $\mathrm{NaOH}$ saíram da bureta — esse mesmo número de mols de ácido estava nos $10{,}0\text{ mL}$ de vinagre.`,
          steps: [
            r`**Passe os volumes para litros:** $V_{\mathrm{NaOH}}=20{,}0\text{ mL}=0{,}020\text{ L}$ e $V_{\text{vinagre}}=10{,}0\text{ mL}=0{,}010\text{ L}$.`,
            r`**Calcule os mols de titulante gastos:** $$n_{\mathrm{NaOH}}=0{,}50\text{ mol/L}\times 0{,}020\text{ L}=0{,}010\text{ mol}.$$`,
            r`**Use a proporção $1:1$:** $n_{\text{ácido}}=0{,}010\text{ mol}$.`,
            r`**Divida pelo volume da amostra de vinagre:** $$M_{\text{ácido}}=\frac{0{,}010\text{ mol}}{0{,}010\text{ L}}=1{,}0\text{ mol/L}.$$`,
            r`**Converta para $\text{g/L}$** usando a massa molar ($60\text{ g/mol}$): $$C=1{,}0\text{ mol/L}\times 60\text{ g/mol}=60\text{ g/L}\text{ (ou }6\%\text{ em massa/volume)}.$$`,
          ],
          answer: r`$1{,}0\text{ mol/L}$ ($60\text{ g/L}$ ou $6\%$ m/v)`,
          pitfalls: [
            r`Aplicar $M_aV_a=M_bV_b$ às cegas em ácidos dipróticos (como $\mathrm{H_2SO_4}$) ou bases diácidas sem multiplicar pelo fator estequiométrico.`,
            r`Esquecer de converter $\text{mL}$ para $\text{L}$ quando o cálculo passa para gramas.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Quando a proporção NÃO é 1:1 (titulação redox)",
          open: true,
          statement: r`Uma amostra contendo íons $\mathrm{Fe^{2+}}$ consome $20{,}0\text{ mL}$ de $\mathrm{KMnO_4}$ $0{,}020\text{ mol/L}$ em meio ácido, segundo $\mathrm{MnO_4^-+5Fe^{2+}+8H^+\to Mn^{2+}+5Fe^{3+}+4H_2O}$. Quantos mols de $\mathrm{Fe^{2+}}$ havia na amostra?`,
          understand: r`Aqui a reação não é $1:1$: cada mol de permanganato ($\mathrm{MnO_4^-}$) oxida **$5$ mols** de $\mathrm{Fe^{2+}}$.`,
          steps: [
            r`**Calcule os mols de titulante ($\mathrm{MnO_4^-}$):** $$n_{\mathrm{MnO_4^-}}=0{,}020\text{ mol/L}\times 0{,}020\text{ L}=4{,}0\times 10^{-4}\text{ mol}.$$`,
            r`**Aplique a estequiometria $1:5$:** $$n_{\mathrm{Fe^{2+}}}=5\cdot n_{\mathrm{MnO_4^-}}=5\times 4{,}0\times 10^{-4}=2{,}0\times 10^{-3}\text{ mol}.$$`,
          ],
          answer: r`$2{,}0\times 10^{-3}\text{ mol}$ de $\mathrm{Fe^{2+}}$`,
          takeaway: r`Nunca use $M_1V_1=M_2V_2$ no automático — passe sempre pelos mols e cheque os coeficientes da reação.`,
        },
        {
          type: "text",
          text: r`Para a titulação dar um resultado confiável, você precisa confiar na concentração do titulante **e** enxergar o ponto de equivalência na hora certa:`,
        },
        {
          type: "list",
          items: [
            r`**Padrão primário e padronização:** reagentes como $\mathrm{NaOH}$ absorvem água e $\mathrm{CO_2}$ do ar, então não servem para preparar uma concentração exata só por pesagem. Antes de usá-los, **padronizamos** a solução titulando uma massa conhecida de um **padrão primário** — substância de alta pureza, estável, não higroscópica e de massa molar alta (como biftalato de potássio para bases e $\mathrm{Na_2CO_3}$ para ácidos).`,
            r`**Titulação de retorno:** quando o analito reage devagar ou é pouco solúvel, adicionamos um **excesso conhecido** de reagente padrão e depois titulamos o que **sobrou** sem reagir.`,
            r`**Meia-equivalência de ácido fraco:** quando você adicionou exatamente metade do volume de base forte necessário para neutralizar todo o ácido fraco, metade do ácido virou base conjugada ($[\mathrm{A^-}]=[\mathrm{HA}]$), logo $\mathrm{pH}=\mathrm{p}K_a$.`,
          ],
        },
        {
          type: "compare",
          title: "Qual indicador escolher na titulação ácido-base?",
          left: {
            label: "Ácido fraco + Base forte → Fenolftaleína",
            tone: "good",
            items: [
              r`No ponto de equivalência sobra a base conjugada (ex.: acetato), que hidrolisa deixando o meio **básico** ($\mathrm{pH}>7$).`,
              r`A fenolftaleína vira entre $\mathrm{pH}\approx 8{,}2$ e $10{,}0$ (incolor $\to$ rosa).`,
            ],
          },
          right: {
            label: "Base fraca + Ácido forte → Alaranjado de metila",
            tone: "neutral",
            items: [
              r`No ponto de equivalência sobra o ácido conjugado (ex.: $\mathrm{NH_4^+}$), deixando o meio **ácido** ($\mathrm{pH}<7$).`,
              r`O alaranjado de metila vira em faixa ácida ($\mathrm{pH}\approx 3{,}1\text{–}4{,}4$). Já para ácido forte + base forte ($\mathrm{pH}=7$), a variação perto da equivalência é tão vertical que ambos funcionam.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Complexometria (EDTA):** o ligante EDTA forma complexos $1:1$ estáveis com cátions metálicos como $\mathrm{Ca^{2+}}$ e $\mathrm{Mg^{2+}}$, sendo o método clássico para medir a dureza da água.`,
            r`**Precipitação (Método de Mohr):** titula-se cloreto ($\mathrm{Cl^-}$) com $\mathrm{Ag^+}$ usando cromato ($\mathrm{CrO_4^{2-}}$) como indicador. Primeiro todo o $\mathrm{AgCl}$ branco precipita; o primeiro excesso de $\mathrm{Ag^+}$ forma precipitado vermelho-tijolo de $\mathrm{Ag_2CrO_4}$, sinalizando o ponto final.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Por que usamos fenolftaleína (vira em pH $\approx 8{,}2\text{–}10{,}0$), e não alaranjado de metila (vira em pH $\approx 3{,}1\text{–}4{,}4$), ao titular ácido acético com $\mathrm{NaOH}$?`,
          options: [
            {
              label: r`Porque no ponto de equivalência o íon acetato sofre hidrólise, deixando o pH básico ($>7$)`,
              correct: true,
              feedback: r`Perfeito! Todo o ácido acético foi convertido em acetato ($\mathrm{CH_3COO^-}$), cuja hidrólise libera $\mathrm{OH^-}$. A viragem ocorre em meio básico, exatamente na faixa da fenolftaleína.`,
            },
            {
              label: r`Porque toda titulação ácido-base tem ponto de equivalência em pH $7$`,
              feedback: r`Cuidado! Só fica em pH $7$ quando ácido **e** base são fortes. Quando um dos dois é fraco, o sal formado desloca o pH do ponto de equivalência.`,
            },
            {
              label: r`Porque a fenolftaleína atua como padrão primário da titulação`,
              feedback: r`Fenolftaleína é um indicador ácido-base, não um padrão primário.`,
            },
          ],
        },
      ],
    },
    {
      id: "gravimetria",
      title: "Gravimetria",
      blocks: [
        {
          type: "text",
          text: r`Enquanto a volumetria mede volumes de solução, a **gravimetria** se baseia em **massa**. O analito em solução é transformado em um **precipitado** insolúvel, puro e de composição conhecida, que é filtrado, lavado, seco (ou calcinado) até massa constante e pesado em balança analítica.`,
        },
        {
          type: "recipe",
          title: "As quatro etapas experimentais da gravimetria",
          steps: [
            r`**Precipitação:** adicionar agente precipitante em excesso para garantir que quase $100\%$ do analito saia de solução como um sólido fácil de filtrar.`,
            r`**Filtração e lavagem:** separar o sólido do líquido e lavar as impurezas adsorvidas (muitas vezes com eletrólito volátil para evitar perda de sólido).`,
            r`**Secagem ou calcinação até massa constante:** aquecer em estufa ou mufla até duas pesagens seguidas darem o mesmo valor (garantindo que não sobrou água).`,
            r`**Pesagem e cálculo:** converter a massa do sólido puro na massa do analito original.`,
          ],
        },
        {
          type: "formula",
          title: "Fator gravimétrico",
          text: r`Para ir direto da massa do precipitado pesado para a massa do analito desejado: $$m_{\text{analito}}=m_{\text{precipitado}}\times\underbrace{\frac{(\text{nº de átomos do analito})\cdot M_{\text{analito}}}{M_{\text{precipitado}}}}_{\text{fator gravimétrico }(FG)}.$$ Por exemplo, ao pesar ferro ($\mathrm{Fe}=56\text{ g/mol}$) na forma de $\mathrm{Fe_2O_3}$ ($160\text{ g/mol}$), cada mol de $\mathrm{Fe_2O_3}$ contém **$2$ mols** de $\mathrm{Fe}$, então $FG=\dfrac{2\cdot 56}{160}=0{,}70$.`,
        },
        {
          type: "intuition",
          title: "Por que o fator gravimétrico funciona?",
          text: r`Ele não é uma fórmula decorada à toa — é apenas estequiometria compactada em uma fração! Você divide $m_{\text{precipitado}}$ por $M_{\text{precipitado}}$ para achar os mols do precipitado, multiplica pelo número de átomos do analito por fórmula para achar os mols do analito e multiplica por $M_{\text{analito}}$ para voltar a gramas.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Teor de cloro por gravimetria",
          open: true,
          statement: r`Uma amostra impura de $0{,}500\text{ g}$ contendo cloreto foi dissolvida e tratada com excesso de $\mathrm{AgNO_3}$. O precipitado de $\mathrm{AgCl}$ seco pesou $0{,}287\text{ g}$ ($M_{\mathrm{AgCl}}=143{,}5\text{ g/mol}$; $M_{\mathrm{Cl}}=35{,}5\text{ g/mol}$). Qual é a porcentagem em massa de cloro na amostra?`,
          understand: r`Cada fórmula de $\mathrm{AgCl}$ contém $1$ átomo de $\mathrm{Cl}$. Aplicamos o fator gravimétrico para achar a massa de cloro dentro do precipitado e dividimos pela massa total da amostra inicial.`,
          steps: [
            r`**Monte o fator gravimétrico** ($1$ átomo de $\mathrm{Cl}$ por $\mathrm{AgCl}$): $$FG=\frac{1\cdot 35{,}5}{143{,}5}\approx 0{,}2474.$$`,
            r`**Calcule a massa de cloro no precipitado:** $$m_{\mathrm{Cl}}=0{,}287\text{ g}\times\frac{35{,}5}{143{,}5}=0{,}0710\text{ g}.$$`,
            r`**Calcule a porcentagem na amostra de $0{,}500\text{ g}$:** $$\text{\% Cl}=\frac{0{,}0710}{0{,}500}\times 100\%=14{,}2\%.$$`,
          ],
          answer: r`$0{,}0710\text{ g}$ de cloro ($14{,}2\%$ na amostra)`,
          pitfalls: [
            r`Esquecer o número de átomos do analito por fórmula do precipitado (como o fator $2$ em $\mathrm{Fe_2O_3}\to 2\mathrm{Fe}$).`,
            r`Dividir pela massa do precipitado em vez da massa da **amostra original** ao calcular o teor percentual.`,
          ],
        },
        {
          type: "warning",
          text: r`Na hora do teor percentual, o denominador é sempre a massa da **amostra original impura**, nunca a massa do precipitado!`,
        },
        {
          type: "checkpoint",
          question: r`Em uma gravimetria de enxofre ($\mathrm{S}=32\text{ g/mol}$), todo o enxofre da amostra foi precipitado como $\mathrm{BaSO_4}$ ($233\text{ g/mol}$), obtendo-se $0{,}466\text{ g}$ de sólido. Qual é a massa de enxofre presente?`,
          options: [
            {
              label: r`$0{,}064\text{ g}$`,
              correct: true,
              feedback: r`Exato! Há $1$ átomo de $\mathrm{S}$ por fórmula de $\mathrm{BaSO_4}$, então $m_{\mathrm{S}} = 0{,}466 \times \frac{32}{233} = 0{,}002\times 32 = 0{,}064\text{ g}$.`,
            },
            {
              label: r`$0{,}128\text{ g}$`,
              feedback: r`Cuidado! Na fórmula $\mathrm{BaSO_4}$ há apenas $1$ átomo de enxofre, e não $2$.`,
            },
            {
              label: r`$0{,}466\text{ g}$`,
              feedback: r`$0{,}466\text{ g}$ é a massa do precipitado inteiro ($\mathrm{BaSO_4}$), que inclui bário e oxigênio além do enxofre.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`No ponto de equivalência de $\mathrm{HCl+NaOH}$, o que se iguala?`, r`Proporção $1:1$.`, [r`Mols de ácido e de base.`], r`$n_{ácido}=n_{base}$`),
      ex(r`De que cor fica a fenolftaleína em meio básico?`, r`Incolor no ácido.`, [r`Rosa.`], r`Rosa`),
      ex(r`Que volume de $\mathrm{HCl}$ $0{,}1$ mol/L neutraliza $25$ mL de $\mathrm{NaOH}$ $0{,}1$ mol/L?`, r`$M_aV_a=M_bV_b$.`, [r`Mesmas concentrações.`], r`$25$ mL`),
      ex(r`Cite características de um padrão primário.`, r`Para pesar com confiança.`, [r`Alta pureza, estável, não absorve umidade, massa molar alta.`], r`Puro, estável, não higroscópico`),
      ex(r`O que se mede na gravimetria?`, r`Balança.`, [r`A massa de um precipitado.`], r`Massa`),
    ],
    [
      ex(r`$20$ mL de $\mathrm{HCl}$ gastam $15$ mL de $\mathrm{NaOH}$ $0{,}2$ mol/L. Concentração do $\mathrm{HCl}$?`, r`Mols de base.`, [r`$0{,}015\cdot0{,}2=0{,}003$ mol em $0{,}02$ L.`], r`$0{,}15$ mol/L`),
      ex(r`$10$ mL de $\mathrm{H_2SO_4}$ gastam $20$ mL de $\mathrm{NaOH}$ $0{,}1$ mol/L. Concentração do ácido?`, r`Diprótico: $1:2$.`, [r`$n_{NaOH}=0{,}002$; ácido $0{,}001$ mol em $0{,}01$ L.`], r`$0{,}1$ mol/L`),
      ex(r`$0{,}287$ g de $\mathrm{AgCl}$ ($143{,}5$ g/mol) foram obtidos. Massa de cloro na amostra? ($\mathrm{Cl}=35{,}5$)`, r`Fator $\frac{35{,}5}{143{,}5}$.`, [r`$0{,}287\cdot0{,}2474$.`], r`$0{,}071$ g`),
      ex(r`O que é uma titulação de retorno?`, r`Excesso conhecido.`, [r`Adiciona-se excesso conhecido de um reagente e titula-se o que sobrou.`], r`Titula-se o excesso que sobrou`),
      ex(r`Que indicador usar na titulação de ácido acético com $\mathrm{NaOH}$?`, r`O pH de equivalência é básico.`, [r`O acetato deixa o meio básico (pH $\approx8{,}7$).`], r`Fenolftaleína`),
    ],
    [
      ex(r`$10$ mL de vinagre gastam $20$ mL de $\mathrm{NaOH}$ $0{,}5$ mol/L. Concentração em g/L de ácido acético?`, r`$0{,}01$ mol em $10$ mL.`, [r`$1$ mol/L $\cdot60$ g/mol.`], r`$60$ g/L`),
      ex(r`$0{,}53$ g de amostra de $\mathrm{Na_2CO_3}$ gastam $80$ mL de $\mathrm{HCl}$ $0{,}1$ mol/L (até $\mathrm{CO_2}$). Pureza? ($106$ g/mol)`, r`$\mathrm{Na_2CO_3+2HCl}$.`, [r`$\mathrm{HCl}$: $0{,}008$ mol; carbonato: $0{,}004$ mol $=0{,}424$ g.`], r`$80\%$`),
      ex(r`$0{,}4$ g de $\mathrm{Fe_2O_3}$ foram pesados. Massa de ferro? ($\mathrm{Fe}=56$, $\mathrm{Fe_2O_3}=160$)`, r`Fator $0{,}7$.`, [r`$0{,}4\cdot0{,}7$.`], r`$0{,}28$ g`),
      ex(r`$0{,}4084$ g de biftalato ($204{,}2$ g/mol, $1:1$ com $\mathrm{NaOH}$) gastam $20$ mL de $\mathrm{NaOH}$. Concentração da base?`, r`Mols de biftalato.`, [r`$\frac{0{,}4084}{204{,}2}=0{,}002$ mol em $0{,}02$ L.`], r`$0{,}1$ mol/L`),
      ex(r`$20$ mL de $\mathrm{KMnO_4}$ $0{,}02$ mol/L oxidam quanto $\mathrm{Fe^{2+}}$? ($\mathrm{MnO_4^-+5Fe^{2+}}$)`, r`Proporção $1:5$.`, [r`$\mathrm{MnO_4^-}$: $4\times10^{-4}$ mol.`], r`$2\times10^{-3}$ mol de $\mathrm{Fe^{2+}}$`),
    ],
    [
      ex(r`$50$ mL de água gastam $10$ mL de EDTA $0{,}01$ mol/L. Dureza em mg/L de $\mathrm{CaCO_3}$?`, r`EDTA reage $1:1$ com $\mathrm{Ca^{2+}}$.`, [r`$10^{-4}$ mol em $0{,}05$ L $=0{,}002$ mol/L; vezes $100$ g/mol $=0{,}2$ g/L.`], r`$200$ mg/L`),
      ex(r`Por que o pH no ponto de equivalência de ácido fraco com base forte é maior que $7$?`, r`O que sobra em solução.`, [r`Sobra o sal do ácido fraco, cujo ânion hidrolisa liberando $\mathrm{OH^-}$.`], r`Hidrólise da base conjugada`),
      ex(r`Na titulação de ácido fraco, quanto vale o pH na meia-equivalência?`, r`Henderson com $[A^-]=[HA]$.`, [r`$\log1=0$.`], r`$\mathrm{pH}=\mathrm{p}K_a$`),
      ex(r`O que acontece se o indicador vira longe do pH de equivalência?`, r`Ponto final $\ne$ equivalência.`, [r`Lê-se um volume errado: erro sistemático da titulação.`], r`Erro de titulação`),
      ex(r`Como funciona o método de Mohr para cloreto?`, r`Precipitação com indicador.`, [r`Titula-se com $\mathrm{Ag^+}$; o $\mathrm{AgCl}$ precipita primeiro e, no fim, o excesso de $\mathrm{Ag^+}$ forma $\mathrm{Ag_2CrO_4}$, vermelho-tijolo.`], r`O cromato de prata sinaliza o fim`),
    ],
  ],
  moreTopics: [],
};

export const estatisticaAnalitica: Lesson = {
  slug: "estatistica-quimica-analitica",
  title: "Estatística",
  summary: "Tratamento de dados em química analítica: erros, desvio padrão, intervalo de confiança, testes e calibração.",
  goals: [
    "Distinguir exatidão, precisão e os tipos de erro",
    "Calcular média, desvio padrão e desvio padrão relativo",
    "Montar intervalos de confiança e aplicar testes t e Q",
    "Usar curvas de calibração e algarismos significativos",
  ],
  sections: [
    {
      id: "erros",
      title: "Exatidão, precisão e erros",
      blocks: [
        {
          type: "text",
          text: r`Nenhuma medida de bancada é perfeita: balanças, pipetas e instrumentos sempre trazem alguma incerteza. A estatística analítica existe para quantificar essa incerteza, separar desvios que têm conserto de flutuações inevitáveis e dizer o quão confiável é o seu resultado.`,
        },
        {
          type: "intuition",
          title: "A analogia do alvo",
          text: r`Pense em dardos lançados contra um alvo. **Precisão** é quão juntos os dardos caem uns dos outros; **exatidão** é quão perto do centro (valor verdadeiro) está a média deles. Você pode acertar todas as flechas num mesmo canto errado (alta precisão, baixa exatidão — sinal de erro sistemático!), assim como uma média pode dar perto do centro com tiros bem espalhados.`,
        },
        {
          type: "compare",
          title: "Exatidão vs. Precisão",
          left: {
            label: "Exatidão (acertar o alvo)",
            tone: "good",
            items: [
              r`Mede o quão próxima a média das suas medidas está do **valor verdadeiro** (ou certificado).`,
              r`Avaliada pelo erro absoluto ($\bar x - x_{\text{verd}}$) e pelo **erro relativo** $\frac{\bar x - x_{\text{verd}}}{x_{\text{verd}}}\times 100\%$.`,
              r`É derrubada principalmente por **erros sistemáticos**.`,
            ],
          },
          right: {
            label: "Precisão (repetibilidade)",
            tone: "neutral",
            items: [
              r`Mede o quão próximas as medidas repetidas (replicatas) estão **umas das outras**, mesmo que estejam longe do valor real.`,
              r`Avaliada pelo **desvio padrão ($s$)** e pelo **desvio padrão relativo ($\mathrm{DPR}$)**.`,
              r`É derrubada principalmente por **erros aleatórios**.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Erro sistemático (determinado):** empurra todas as leituras **sempre para o mesmo lado** (ex.: pipeta descalibrada, indicador que vira tarde, contaminação no reagente). Ele pode ser detectado e corrigido com calibração, brancos e padrões certificados.`,
            r`**Erro aleatório (indeterminado):** pequenas flutuações imprevisíveis para cima e para baixo (leitura do menisco, corrente de ar na balança, ruído eletrônico). Diminui quando aumentamos o número de replicatas $n$.`,
          ],
        },
        {
          type: "warning",
          text: r`Fazer mais replicatas ($n$ maior) diminui o **erro aleatório** da média, mas **nunca elimina um erro sistemático**. Se a balança estiver descalibrada em $+0{,}5\text{ g}$, medir $100$ vezes continuará dando uma média errada em $+0{,}5\text{ g}$.`,
        },
        {
          type: "formula",
          title: "Média, desvio padrão amostral e DPR",
          text: r`Para $n$ replicatas $x_1,x_2,\dots,x_n$: $$\bar x=\frac{1}{n}\sum_{i=1}^n x_i, \qquad s=\sqrt{\frac{\sum_{i=1}^n(x_i-\bar x)^2}{n-1}}, \qquad \mathrm{DPR}=\frac{s}{\bar x}\times 100\%.$$ Usamos $n-1$ (graus de liberdade) no denominador de $s$ porque um grau de liberdade já foi gasto ao calcular a própria média $\bar x$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando média, s, DPR e erro relativo",
          open: true,
          statement: r`Três titulações deram $10{,}1$; $10{,}3$ e $10{,}2\text{ mmol/L}$ para um padrão certificado cujo valor verdadeiro é $10{,}0\text{ mmol/L}$. Calcule $\bar x$, $s$, $\mathrm{DPR}$ e o erro relativo.`,
          understand: r`Primeiro achamos a média $\bar x$; depois medimos a dispersão das replicatas entre si ($s$ e $\mathrm{DPR}$) e, por fim, comparamos a média com o valor verdadeiro ($10{,}0$).`,
          steps: [
            r`**Média:** $$\bar x=\frac{10{,}1+10{,}3+10{,}2}{3}=\frac{30{,}6}{3}=10{,}2\text{ mmol/L}.$$`,
            r`**Desvios em relação à média $(x_i-\bar x)$:** $-0{,}1$; $+0{,}1$; $0$. Somando os quadrados: $(-0{,}1)^2+(0{,}1)^2+0^2=0{,}02$.`,
            r`**Desvio padrão ($n-1=2$):** $$s=\sqrt{\frac{0{,}02}{3-1}}=\sqrt{0{,}01}=0{,}1\text{ mmol/L}.$$`,
            r`**Desvio padrão relativo:** $$\mathrm{DPR}=\frac{0{,}1}{10{,}2}\times 100\%\approx 0{,}98\%.$$`,
            r`**Erro relativo frente ao valor verdadeiro ($10{,}0$):** $$E_r=\frac{10{,}2-10{,}0}{10{,}0}\times 100\%=+2{,}0\%.$$`,
          ],
          answer: r`$\bar x=10{,}2\text{ mmol/L}$; $s=0{,}1\text{ mmol/L}$; $\mathrm{DPR}\approx 0{,}98\%$; $E_r=+2{,}0\%$`,
          pitfalls: [
            r`Dividir por $n$ em vez de $n-1$ na fórmula de $s$: em amostras pequenas de laboratório ($n=3,4,5$), dividir por $n$ subestima a dispersão real.`,
          ],
        },
      ],
    },
    {
      id: "inferencia",
      title: "Intervalos e testes",
      blocks: [
        {
          type: "text",
          text: r`Com poucas replicatas, a média $\bar x$ quase nunca bate exatamente no valor verdadeiro $\mu$. Os testes a seguir respondem a três perguntas práticas: qual é a faixa provável de $\mu$? A diferença para um padrão é erro sistemático? Um ponto muito afastado pode ser jogado fora?`,
        },
        {
          type: "intuition",
          title: "Por que usamos o t de Student em laboratório?",
          text: r`Com apenas $3$ a $5$ medidas, não sabemos o desvio padrão verdadeiro da população — só temos uma estimativa $s$ tirada dessa amostra pequena. A distribuição **$t$ de Student** alarga a margem de segurança para compensar essa incerteza extra de $s$; quanto mais replicatas você faz, menor fica $t$ e maior fica $\sqrt{n}$, estreitando o intervalo.`,
        },
        {
          type: "formula",
          title: "Intervalo de confiança (IC) para a média",
          text: r`$$\mu=\bar x\pm\frac{t\,s}{\sqrt n},$$ usando o $t$ de Student para $n-1$ graus de liberdade (a $95\%$: $t=4{,}30$ para $n=3$; $3{,}18$ para $n=4$; $2{,}78$ para $n=5$). Aumentar o número de replicatas $n$ estreita o intervalo por dois motivos: $\sqrt n$ cresce no denominador e $t$ diminui.`,
        },
        {
          type: "formula",
          title: "Teste t contra valor de referência",
          text: r`$$t_{\text{calc}}=\frac{|\bar x-\mu|\sqrt n}{s}.$$ Se $t_{\text{calc}}>t_{\text{tabela}}$, a diferença entre sua média $\bar x$ e o valor certificado $\mu$ é estatisticamente significativa — **há erro sistemático**. Caso contrário, a diferença pode ser explicada apenas por variação aleatória.`,
        },
        {
          type: "formula",
          title: "Teste Q (Dixon) para valores suspeitos",
          text: r`Coloque os dados em ordem crescente e calcule: $$Q=\frac{|\text{valor suspeito}-\text{vizinho mais próximo}|}{\text{amplitude (maior}-\text{menor)}}.$$ Só descarte o ponto se $Q>Q_{\text{crítico}}$ (a $95\%$: $Q_{\text{crít}}=0{,}970$ para $n=3$; $0{,}829$ para $n=4$; $0{,}710$ para $n=5$).`,
        },
        {
          type: "warning",
          text: r`No **Teste Q**, sempre ordene os dados primeiro! O "vizinho mais próximo" é o ponto imediatamente ao lado do valor suspeito na lista ordenada. E só descarte se $Q > Q_{\text{crítico}}$ — se ficar abaixo ou empatar, mantenha o dado.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Aplicando o Teste Q e o Teste t",
          open: true,
          statement: r`(a) Nas medidas $10{,}1$; $10{,}2$; $10{,}3$; $10{,}9$, o ponto $10{,}9$ deve ser descartado a $95\%$ ($Q_{\text{crít}}=0{,}829$)? (b) Nos dados do Exemplo 1 ($\bar x=10{,}2$, $s=0{,}1$, $n=3$, $t_{\text{tab}}=4{,}30$), há erro sistemático frente ao padrão certificado $\mu=10{,}0$?`,
          understand: r`Em (a) verificamos se a distância de $10{,}9$ até seu vizinho mais próximo ($10{,}3$) é grande o suficiente frente à amplitude total. Em (b) comparamos $t_{\text{calc}}$ com o limite $t_{\text{tab}}$.`,
          steps: [
            r`**Item (a) — Teste Q:** o vizinho mais próximo de $10{,}9$ é $10{,}3$, e a amplitude é $10{,}9-10{,}1=0{,}8$: $$Q=\frac{10{,}9-10{,}3}{10{,}9-10{,}1}=\frac{0{,}6}{0{,}8}=0{,}75.$$ Como $0{,}75 < 0{,}829$, o valor **$10{,}9$ não pode ser descartado** (fica).`,
            r`**Item (b) — Teste t:** substituindo $\bar x=10{,}2$, $\mu=10{,}0$, $s=0{,}1$ e $n=3$: $$t_{\text{calc}}=\frac{|10{,}2-10{,}0|\sqrt 3}{0{,}1}=2\sqrt 3\approx 3{,}46.$$`,
            r`**Conclusão do Teste t:** como $3{,}46 < 4{,}30$, não há evidência estatística (a $95\%$) de erro sistemático. (E conferindo pelo IC $95\%$: $10{,}2\pm\frac{4{,}30\cdot 0{,}1}{\sqrt 3}\approx 10{,}2\pm 0{,}25$, intervalo que contém $10{,}0$.)`,
          ],
          answer: r`(a) Não descarta ($Q=0{,}75<0{,}829$); (b) Não há erro sistemático significativo ($t_{\text{calc}}\approx 3{,}46<4{,}30$)`,
          takeaway: r`Na estatística analítica, você só rejeita uma medida (Teste Q) ou acusa erro sistemático (Teste t) quando o valor calculado **ultrapassa** o valor crítico da tabela.`,
        },
        {
          type: "checkpoint",
          question: r`Para $4$ replicatas, você testou uma medida suspeita pelo Teste Q e encontrou $Q=0{,}78$, sendo $Q_{\text{crít}}=0{,}829$ (a $95\%$). O que você deve fazer?`,
          options: [
            {
              label: r`Manter a medida suspeita no conjunto de dados`,
              correct: true,
              feedback: r`Correto! Como $Q=0{,}78 < Q_{\text{crít}}=0{,}829$, a evidência não é forte o bastante para descartar o ponto a $95\%$ de confiança.`,
            },
            {
              label: r`Descartar a medida suspeita imediatamente`,
              feedback: r`Armadilha! Só se descarta quando $Q > Q_{\text{crít}}$. Em conjuntos pequenos ($n=4$), é fácil um ponto parecer distante por puro acaso.`,
            },
          ],
        },
      ],
    },
    {
      id: "calibracao",
      title: "Calibração e algarismos significativos",
      blocks: [
        {
          type: "text",
          text: r`Em análises instrumentais (espectrofotometria, cromatografia), o aparelho mede um sinal $y$ (como absorbância) em vez da concentração $x$. Para ligar os dois, medimos padrões de concentração conhecida e ajustamos uma **curva de calibração** linear pelo método dos mínimos quadrados.`,
        },
        {
          type: "formula",
          title: "Curva de calibração e limite de detecção (LD)",
          text: r`$$y=a+bx \implies x_{\text{amostra}}=\frac{y_{\text{amostra}}-a}{b}, \qquad \mathrm{LD}=\frac{3\,s_{\text{branco}}}{b},$$ onde $a$ é o intercepto (sinal residual do branco), $b$ é a inclinação (**sensibilidade** do método) e $s_{\text{branco}}$ é o desvio padrão de várias leituras do branco.`,
        },
        {
          type: "intuition",
          title: "O que a inclinação b e o LD dizem sobre o aparelho?",
          text: r`Quanto maior a inclinação $b$, maior é o salto de sinal para uma pequena mudança de concentração — ou seja, o método é mais **sensível** e consegue detectar concentrações menores (por isso $b$ está no denominador de $\mathrm{LD}=3s_{\text{branco}}/b$). Já o fator $3s_{\text{branco}}$ garante que o sinal da amostra seja pelo menos $3$ vezes maior que o ruído de fundo do branco.`,
        },
        {
          type: "recipe",
          title: "Algarismos significativos e propagação de incertezas",
          steps: [
            r`**Soma e subtração:** o resultado mantém tantas **casas decimais** quanto o termo com menos casas decimais (ex.: $12{,}11+0{,}3=12{,}41\to 12{,}4$).`,
            r`**Multiplicação e divisão:** o resultado mantém tantos **algarismos significativos** quanto o fator com menos significativos (ex.: $2{,}05\times 3{,}1=6{,}355\to 6{,}4$, dois significativos).`,
            r`**Logaritmo (pH):** o número de **casas decimais** do pH é igual ao número de **algarismos significativos** de $[\mathrm{H^+}]$ (ex.: $1{,}34\times 10^{-3}$ tem $3$ significativos $\to \mathrm{pH}=2{,}873$).`,
            r`**Propagação de desvios:** em somas e subtrações, $s_y=\sqrt{s_1^2+s_2^2}$; em produtos e divisões, somam-se os quadrados dos **desvios relativos**: $\frac{s_y}{y}=\sqrt{\left(\frac{s_1}{x_1}\right)^2+\left(\frac{s_2}{x_2}\right)^2}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Curva de calibração, LD e propagação de desvios",
          open: true,
          statement: r`Uma curva de calibração forneceu $A=0{,}10\,c+0{,}02$, com $s_{\text{branco}}=0{,}002$. (a) Qual a concentração de uma amostra com absorbância $A=0{,}32$? (b) Qual é o limite de detecção ($\mathrm{LD}$)? (c) Se duas massas com desvios $0{,}03\text{ g}$ e $0{,}04\text{ g}$ são somadas, qual o desvio da soma?`,
          understand: r`Em (a) invertemos a equação da reta para isolar $c$; em (b) aplicamos $\mathrm{LD}=3s_{\text{branco}}/b$; em (c) somamos os quadrados dos desvios absolutos porque a operação é uma soma.`,
          steps: [
            r`**Item (a) — concentração pela reta:** subtraindo o intercepto $a=0{,}02$ e dividindo pela inclinação $b=0{,}10$: $$c=\frac{0{,}32-0{,}02}{0{,}10}=\frac{0{,}30}{0{,}10}=3{,}0.$$`,
            r`**Item (b) — limite de detecção:** $$\mathrm{LD}=\frac{3\cdot 0{,}002}{0{,}10}=\frac{0{,}006}{0{,}10}=0{,}06.$$`,
            r`**Item (c) — propagação na soma:** $$s_{\text{soma}}=\sqrt{0{,}03^2+0{,}04^2}=\sqrt{0{,}0009+0{,}0016}=\sqrt{0{,}0025}=0{,}05\text{ g}.$$`,
          ],
          answer: r`(a) $c=3{,}0$; (b) $\mathrm{LD}=0{,}06$; (c) $s_{\text{soma}}=0{,}05\text{ g}$`,
          takeaway: r`Na propagação de erros, nunca some os desvios diretamente ($0{,}03+0{,}04$): use sempre a soma quadrática ($\sqrt{s_1^2+s_2^2}$), pois erros aleatórios independentes podem se cancelar parcialmente.`,
        },
        {
          type: "warning",
          text: r`Nunca arredonde resultados intermediários durante uma sequência de contas: mantenha dígitos extras na calculadora e arredonde apenas a resposta final.`,
        },
        {
          type: "checkpoint",
          question: r`Uma curva de calibração deu $A = 0{,}20\,c + 0{,}01$, com $s_{\text{branco}}=0{,}004$. Quanto valem o limite de detecção ($\mathrm{LD}=3s_{\text{branco}}/b$) e a concentração de uma amostra com $A=0{,}41$?`,
          options: [
            {
              label: r`$\mathrm{LD}=0{,}06$ e $c=2{,}0$`,
              correct: true,
              feedback: r`Isso mesmo! $\mathrm{LD}=\frac{3\cdot 0{,}004}{0{,}20}=0{,}06$, e isolando $c$: $c=\frac{0{,}41-0{,}01}{0{,}20}=2{,}0$.`,
            },
            {
              label: r`$\mathrm{LD}=1{,}20$ e $c=2{,}05$`,
              feedback: r`Cuidado com $a$ e $b$: $b=0{,}20$ é o coeficiente angular (vai no denominador) e $a=0{,}01$ precisa ser subtraído de $0{,}41$ antes de dividir.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Diferencie exatidão e precisão.`, r`Valor verdadeiro x entre si.`, [r`Exatidão: perto do verdadeiro. Precisão: medidas concordam entre si.`], r`Exatidão: verdade; precisão: repetibilidade`),
      ex(r`Uma pipeta descalibrada causa que tipo de erro?`, r`Sempre no mesmo sentido.`, [r`Sistemático.`], r`Sistemático`),
      ex(r`Média de $10{,}1$; $10{,}3$; $10{,}2$.`, r`Some e divida.`, [r`$\frac{30{,}6}{3}$.`], r`$10{,}2$`),
      ex(r`Valor verdadeiro $10{,}0$ e média $10{,}2$. Erro absoluto?`, r`Diferença.`, [r`$10{,}2-10{,}0$.`], r`$0{,}2$`),
      ex(r`E o erro relativo?`, r`Divida pelo verdadeiro.`, [r`$\frac{0{,}2}{10}$.`], r`$2\%$`),
    ],
    [
      ex(r`Desvio padrão de $10{,}1$; $10{,}3$; $10{,}2$.`, r`Desvios $-0{,}1$; $0{,}1$; $0$.`, [r`$\sqrt{\frac{0{,}02}{2}}$.`], r`$0{,}1$`),
      ex(r`Desvio padrão relativo dos mesmos dados.`, r`$\frac{s}{\bar x}$.`, [r`$\frac{0{,}1}{10{,}2}$.`], r`$\approx0{,}98\%$`),
      ex(r`Quanto é $2{,}05\times3{,}1$ com os algarismos certos?`, r`O menor tem $2$ significativos.`, [r`$6{,}355$.`], r`$6{,}4$`),
      ex(r`Quanto é $12{,}11+0{,}3$?`, r`Menos casas decimais: uma.`, [r`$12{,}41$.`], r`$12{,}4$`),
      ex(r`IC de $95\%$ para os dados $10{,}1$; $10{,}3$; $10{,}2$ ($t=4{,}30$).`, r`$\bar x\pm\frac{ts}{\sqrt n}$.`, [r`$\frac{4{,}30\cdot0{,}1}{\sqrt3}\approx0{,}25$.`], r`$10{,}2\pm0{,}25$`),
    ],
    [
      ex(r`Dados $10{,}1$; $10{,}2$; $10{,}3$; $10{,}9$. O $10{,}9$ pode ser descartado? ($Q_{crít}=0{,}829$)`, r`Teste Q.`, [r`$Q=\frac{10{,}9-10{,}3}{10{,}9-10{,}1}=0{,}75$.`], r`Não ($0{,}75<0{,}829$): fica`),
      ex(r`Média $10{,}2$, $s=0{,}1$, $n=3$, valor certificado $10{,}0$. Há erro sistemático a $95\%$? ($t=4{,}30$)`, r`$t_{calc}=\frac{|\bar x-\mu|\sqrt n}{s}$.`, [r`$\frac{0{,}2\sqrt3}{0{,}1}\approx3{,}46$.`], r`Não: $3{,}46<4{,}30$`),
      ex(r`Duas massas com desvios $0{,}03$ e $0{,}04$ g são somadas. Desvio da soma?`, r`$\sqrt{s_1^2+s_2^2}$.`, [r`$\sqrt{0{,}0009+0{,}0016}$.`], r`$0{,}05$ g`),
      ex(r`Calibração $A=0{,}1c+0{,}02$. A amostra deu $A=0{,}32$. Concentração?`, r`Isole $c$.`, [r`$\frac{0{,}32-0{,}02}{0{,}1}$.`], r`$3$`),
      ex(r`Limite de detecção com $s_{branco}=0{,}002$ e inclinação $0{,}1$.`, r`$\frac{3s}{b}$.`, [r`$\frac{0{,}006}{0{,}1}$.`], r`$0{,}06$`),
    ],
    [
      ex(r`Uma razão tem numerador com desvio relativo $0{,}5\%$ e denominador com $1\%$. Desvio relativo da razão?`, r`Some os quadrados dos relativos.`, [r`$\sqrt{0{,}25+1}\%$.`], r`$\approx1{,}1\%$`),
      ex(r`Pontos de calibração $(0;0{,}01)$, $(1;0{,}11)$, $(2;0{,}21)$. Equação da reta?`, r`Estão alinhados.`, [r`Inclinação $0{,}1$, intercepto $0{,}01$.`], r`$y=0{,}01+0{,}1x$`),
      ex(r`$[\mathrm{H^+}]=1{,}34\times10^{-3}$ (três significativos). Como escrever o pH?`, r`No pH, o número de **casas decimais** é o de significativos de $[\mathrm{H^+}]$.`, [r`$-\log(1{,}34\times10^{-3})=2{,}873$.`], r`$2{,}873$`),
      ex(r`Por que mais replicatas estreitam o intervalo de confiança?`, r`Dois efeitos.`, [r`$\sqrt n$ cresce no denominador e $t$ diminui com mais graus de liberdade.`], r`Por $\sqrt n$ e por $t$ menor`),
      ex(r`Como detectar um erro sistemático do método?`, r`Material de referência.`, [r`Analise um padrão certificado e compare com o valor certificado (teste t).`], r`Com padrão certificado e teste t`),
    ],
  ],
  moreTopics: [],
};

export const introducaoOrganica: Lesson = {
  slug: "introducao-a-quimica-organica",
  title: "Introdução à Química Orgânica",
  summary: "O carbono, cadeias, funções orgânicas, nomenclatura e isomeria.",
  goals: [
    "Entender as características do carbono e classificar cadeias",
    "Reconhecer as principais funções orgânicas",
    "Nomear compostos simples pela IUPAC",
    "Identificar isomeria plana e espacial",
  ],
  sections: [
    {
      id: "carbono",
      title: "O carbono e as cadeias",
      blocks: [
        {
          type: "text",
          text: r`Por que um único elemento químico forma milhões de moléculas diferentes — de plásticos a fármacos e proteínas? Porque o carbono combina duas características raras: ele é **tetravalente** (faz $4$ ligações covalentes) e forma **cadeias longas, ramificadas ou fechadas** ligando-se consigo mesmo.`,
        },
        {
          type: "formula",
          title: "Hibridização do carbono",
          text: r`Olhe para as ligações ao redor do carbono:
- **Só ligações simples** ($4$ ligações $\sigma$): **$sp^3$** (tetraédrico, $\approx 109{,}5^\circ$).
- **Uma ligação dupla** ($3\,\sigma+1\,\pi$): **$sp^2$** (trigonal plano, $\approx 120^\circ$).
- **Uma tripla ou duas duplas** ($2\,\sigma+2\,\pi$): **$sp$** (linear, $180^\circ$).`,
        },
        {
          type: "intuition",
          title: "Atalho rápido para acertar a hibridização",
          text: r`Conte quantas **direções** (átomos vizinhos) saem do carbono — uma ligação dupla ou tripla conta como uma única direção: $4$ vizinhos $\to sp^3$ ($1+3=4$); $3$ vizinhos $\to sp^2$ ($1+2=3$); $2$ vizinhos $\to sp$ ($1+1=2$).`,
        },
        {
          type: "list",
          items: [
            r`**Classificação do carbono:** conte a quantos **outros átomos de carbono** ele está ligado diretamente — **primário** ($1$), **secundário** ($2$), **terciário** ($3$) ou **quaternário** ($4$). Não conte hidrogênios nem oxigênios!`,
            r`**Classificação das cadeias:** **aberta** ou **fechada**; **normal** (só duas pontas) ou **ramificada** (tem carbono terciário ou quaternário); **saturada** (só simples entre carbonos) ou **insaturada** (dupla ou tripla entre carbonos); **homogênea** (só C na sequência) ou **heterogênea** (com **heteroátomo**, como O ou N, *entre* carbonos); **aromática** (contém anel benzênico, $\mathrm{C_6H_6}$).`,
          ],
        },
        {
          type: "warning",
          text: r`Uma dupla $\mathrm{C=O}$ ou um grupo $-\mathrm{OH}$ na ponta **não** tornam a cadeia insaturada nem heterogênea! Para ser insaturada, a dupla/tripla precisa estar **entre dois carbonos**; para ser heterogênea, o átomo diferente precisa estar **no meio** da cadeia, ligado a dois carbonos (como no éter $\mathrm{CH_3-O-CH_3}$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Classificando carbonos, hibridização e cadeia",
          open: true,
          statement: r`Analise a molécula $\mathrm{CH_3-CH(CH_3)-CH=CH_2}$ (3-metilbut-1-eno): (a) classifique a cadeia carbônica; (b) diga quantos carbonos primários, secundários e terciários existem; (c) indique a hibridização dos carbonos da dupla ligação e das metilas.`,
          understand: r`Olhamos separadamente para o esqueleto entre carbonos (cadeia), para quantos carbonos vizinhos cada C possui (primário/secundário/terciário) e para o número de direções ao redor de cada C (hibridização).`,
          steps: [
            r`**Item (a) — cadeia:** não forma ciclo (**aberta**), tem mais de duas pontas por causa do $-\mathrm{CH_3}$ pendurado (**ramificada**), possui $\mathrm{C=C}$ entre carbonos (**insaturada**) e só tem carbonos na sequência (**homogênea**).`,
            r`**Item (b) — tipo de cada carbono:** as duas pontas $-\mathrm{CH_3}$ (C4 e a ramificação) e o $=\mathrm{CH_2}$ (C1) ligam-se a apenas $1$ outro carbono $\to$ **$3$ primários**; o $=\mathrm{CH}-$ (C2) liga-se ao C1 e ao C3 $\to$ **$1$ secundário**; o $-\mathrm{CH}-$ (C3) liga-se a $3$ outros carbonos (C2, C4 e a ramificação) $\to$ **$1$ terciário**.`,
            r`**Item (c) — hibridização:** os dois carbonos da dupla $\mathrm{C=C}$ (C1 e C2) têm $3$ direções cada $\to$ **$sp^2$**; os demais carbonos fazem só ligações simples ($4$ direções) $\to$ **$sp^3$**.`,
          ],
          answer: r`(a) Aberta, ramificada, insaturada, homogênea; (b) $3$ primários, $1$ secundário, $1$ terciário; (c) dupla $sp^2$, demais $sp^3$`,
        },
        {
          type: "checkpoint",
          question: r`No ácido acético ($\mathrm{CH_3-COOH}$), qual é a hibridização do carbono da carboxila ($-\mathrm{COOH}$) e como a cadeia carbônica é classificada?`,
          options: [
            {
              label: r`$sp^2$; cadeia aberta, saturada e homogênea`,
              correct: true,
              feedback: r`Perfeito! O carbono da carboxila tem uma dupla $\mathrm{C=O}$ ($3$ vizinhos $\to sp^2$), mas a ligação entre os dois carbonos é simples e não há heteroátomo entre carbonos — logo a cadeia é saturada e homogênea.`,
            },
            {
              label: r`$sp^2$; cadeia insaturada e heterogênea`,
              feedback: r`Pegadinha clássica! A dupla é $\mathrm{C=O}$ (não $\mathrm{C=C}$) e os oxigênios não estão entre dois carbonos; portanto a cadeia é saturada e homogênea.`,
            },
            {
              label: r`$sp^3$; cadeia saturada e homogênea`,
              feedback: r`A classificação da cadeia está certa, mas o carbono da carboxila faz uma dupla ligação com o oxigênio, então é $sp^2$ (não $sp^3$).`,
            },
          ],
        },
      ],
    },
    {
      id: "funcoes",
      title: "Funções orgânicas e nomenclatura IUPAC",
      blocks: [
        {
          type: "text",
          text: r`As propriedades e reações de um composto orgânico dependem do seu **grupo funcional** — a assinatura estrutural que define a qual família química a molécula pertence.`,
        },
        {
          type: "list",
          items: [
            r`**Hidrocarbonetos (só C e H):** alcanos (só simples, $-\text{ano}$), alcenos (dupla, $-\text{eno}$), alcinos (tripla, $-\text{ino}$), aromáticos (anel benzênico, $\mathrm{C_6H_6}$).`,
            r`**Álcool vs. Fenol:** ambos têm $-\mathrm{OH}$, mas no **álcool** ($-\text{ol}$) o $-\mathrm{OH}$ está em carbono **saturado** ($\mathrm{CH_3CH_2OH}$), enquanto no **fenol** está ligado diretamente ao **anel aromático**.`,
            r`**Aldeído vs. Cetona:** ambos têm carbonila ($\mathrm{C=O}$). No **aldeído** ($-\text{al}$), o grupo $-\mathrm{CHO}$ fica na **ponta** da cadeia; na **cetona** ($-\text{ona}$), o $\mathrm{C=O}$ fica **entre dois carbonos**.`,
            r`**Ácido carboxílico, Éster e Éter:** **ácido carboxílico** tem $-\mathrm{COOH}$ ($\text{ácido}\dots-\text{oico}$); trocando o H do ácido por uma cadeia carbônica forma-se o **éster** ($-\mathrm{COO}-$, nome $-\text{ato de}\ -\text{ila}$); **éter** tem só $-\mathrm{O}-$ entre carbonos (sem $\mathrm{C=O}$).`,
            r`**Amina vs. Amida:** **amina** deriva da amônia ($-\mathrm{NH_2}$, $-\mathrm{NH}-$, $-\mathrm{N}-$); **amida** tem o nitrogênio ligado diretamente a uma carbonila ($-\mathrm{CONH_2}$).`,
          ],
        },
        {
          type: "compare",
          title: "Pares de funções que mais caem em pegadinha",
          left: {
            label: "Sem carbonila direta / ponta",
            tone: "neutral",
            items: [
              r`**Álcool** ($\mathrm{R-OH}$ em C $sp^3$) vs. **Fenol** ($\mathrm{Ar-OH}$ no anel).`,
              r`**Éter** ($\mathrm{R-O-R'}$, só oxigênio no meio) vs. **Éster** ($\mathrm{R-COO-R'}$, tem $\mathrm{C=O}$ junto ao $\mathrm{O}$).`,
            ],
          },
          right: {
            label: "Com carbonila (C=O) ou nitrogênio",
            tone: "good",
            items: [
              r`**Aldeído** ($-\mathrm{CHO}$ na ponta) vs. **Cetona** ($\mathrm{R-CO-R'}$ no meio).`,
              r`**Amina** (N em carbono comum) vs. **Amida** (N ligado diretamente ao $\mathrm{C=O}$).`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como montar o nome oficial pela IUPAC",
          steps: [
            r`**Ache a cadeia principal:** a maior sequência contínua que contenha a função principal (e as insaturações).`,
            r`**Numere pela ordem de prioridade:** dê o menor número possível primeiro à **função**, depois às **insaturações** (dupla/tripla) e por último às **ramificações**.`,
            r`**Monte o nome:** $[\text{ramificações}] + \text{prefixo (nº de C)} + \text{infixo (an/en/in)} + \text{sufixo (função)}$. Prefixos: $1=\text{met}$, $2=\text{et}$, $3=\text{prop}$, $4=\text{but}$, $5=\text{pent}$, $6=\text{hex}\dots$`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Nomeando passo a passo pela IUPAC",
          open: true,
          statement: r`Dê o nome IUPAC de: (a) $\mathrm{CH_3-CH(CH_3)-CH_2-CH_3}$; (b) $\mathrm{CH_2=CH-CH_2OH}$.`,
          understand: r`Seguimos a receita em três etapas: escolher a cadeia principal, numerar respeitando a prioridade (função $>$ insaturação $>$ ramificação) e montar prefixo + infixo + sufixo.`,
          steps: [
            r`**Item (a) $\mathrm{CH_3-CH(CH_3)-CH_2-CH_3}$:** é um alcano cuja cadeia mais longa tem $4$ carbonos ($\text{but}+\text{an}+\text{o}=\text{butano}$), com uma metila ($-\mathrm{CH_3}$) presa ao carbono vizinho à ponta esquerda.`,
            r`**Numeração em (a):** da esquerda para a direita a metila cai no **C2** (menor que C3 da direita para a esquerda). Resultado: **2-metilbutano**.`,
            r`**Item (b) $\mathrm{CH_2=CH-CH_2OH}$:** há função álcool ($-\mathrm{OH}$, sufixo $-\text{ol}$) e uma dupla ($\text{en}$) numa cadeia de $3$ carbonos ($\text{prop}$).`,
            r`**Numeração em (b):** a **função** manda na numeração! Começando pela ponta do $-\mathrm{OH}$ (direita), o $-\mathrm{OH}$ fica no **C1** e a dupla no **C2** $\to$ **prop-2-en-1-ol**.`,
          ],
          answer: r`(a) 2-metilbutano; (b) prop-2-en-1-ol`,
          pitfalls: [
            r`No item (b), começar a numerar pela dupla ligação e escrever "prop-1-en-3-ol". Lembre: a **função** sempre tem prioridade sobre a dupla.`,
          ],
        },
      ],
    },
    {
      id: "isomeria",
      title: "Isomeria plana e espacial",
      blocks: [
        {
          type: "text",
          text: r`**Isômeros** são compostos distintos que têm exatamente a **mesma fórmula molecular** (mesmos átomos), mas estruturas diferentes — o que pode mudar totalmente seu ponto de ebulição, cheiro e atividade biológica.`,
        },
        {
          type: "compare",
          title: "Isomeria plana vs. Isomeria espacial",
          left: {
            label: "Plana (constitucional)",
            tone: "neutral",
            items: [
              r`Os átomos estão ligados numa **ordem diferente** (muda a conectividade no plano).`,
              r`Subtipos: **cadeia** (butano / metilpropano), **posição** (propan-1-ol / propan-2-ol), **função** (etanol / éter dimetílico, $\mathrm{C_2H_6O}$), **compensação** (posição do heteroátomo) e **tautomeria** (equilíbrio enol $\rightleftharpoons$ cetona/aldeído).`,
            ],
          },
          right: {
            label: "Espacial (estereoisomeria)",
            tone: "good",
            items: [
              r`A sequência de ligações é idêntica, mas muda a **orientação 3D** no espaço.`,
              r`Subtipos: **geométrica (*cis/trans*)** e **óptica** (enantiômeros que desviam a luz polarizada).`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Geométrica (*cis/trans*):** exige rigidez que impeça a rotação (dupla $\mathrm{C=C}$ ou cadeia fechada) **e** que **cada** carbono envolvido tenha **dois ligantes diferentes entre si**. No *cis*, os ligantes iguais ficam do mesmo lado; no *trans*, em lados opostos.`,
            r`**Óptica:** exige assimetria (imagem no espelho não sobreponível), normalmente causada por **carbono quiral** — um carbono $sp^3$ ligado a **quatro grupos diferentes**. Com $n$ carbonos quirais distintos (sem plano de simetria/forma *meso*), há até $2^n$ estereoisômeros.`,
          ],
        },
        {
          type: "warning",
          text: r`Para checar se um carbono é **quiral**, olhe para os **quatro grupos inteiros** ligados a ele — não só para o primeiro átomo! No butan-2-ol, o C2 se liga a dois outros carbonos ($-\mathrm{CH_3}$ e $-\mathrm{CH_2CH_3}$), mas esses dois grupos são diferentes, então o C2 é quiral.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Testando isomeria cis/trans e quiralidade",
          open: true,
          statement: r`(a) Por que o but-2-eno ($\mathrm{CH_3CH=CHCH_3}$) tem isomeria *cis/trans*, mas o but-1-eno ($\mathrm{CH_2=CHCH_2CH_3}$) não tem? (b) O butan-2-ol ($\mathrm{CH_3-CH(OH)-CH_2-CH_3}$) possui carbono quiral?`,
          understand: r`Para *cis/trans*, checamos os dois ligantes de **cada** carbono da dupla. Para quiralidade, procuramos um carbono ligado a quatro grupos diferentes entre si.`,
          steps: [
            r`**Item (a) — but-2-eno:** o C2 da dupla tem $-\mathrm{H}$ e $-\mathrm{CH_3}$ (diferentes); o C3 também tem $-\mathrm{H}$ e $-\mathrm{CH_3}$ (diferentes). Logo, **tem** isômeros *cis* e *trans*.`,
            r`**Item (a) — but-1-eno:** o C1 da dupla tem $-\mathrm{H}$ e $-\mathrm{H}$ (dois ligantes **iguais**!). Trocar os dois H de lugar não muda a molécula, logo **não tem** *cis/trans*.`,
            r`**Item (b) — butan-2-ol:** olhando para o C2, seus quatro ligantes são $-\mathrm{H}$, $-\mathrm{OH}$, $-\mathrm{CH_3}$ e $-\mathrm{CH_2CH_3}$ — todos diferentes entre si! Logo, o **C2 é quiral**.`,
          ],
          answer: r`(a) Só o but-2-eno tem *cis/trans*; (b) Sim, o C2 do butan-2-ol é quiral`,
          pitfalls: [
            r`Achar que toda dupla $\mathrm{C=C}$ garante isomeria geométrica: se qualquer um dos dois carbonos tiver dois ligantes iguais (como $\mathrm{=CH_2}$), não há *cis/trans*.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Uma molécula orgânica possui $2$ carbonos quirais diferentes entre si e não apresenta plano de simetria interno (sem forma *meso*). Quantos estereoisômeros opticamente ativos ela possui?`,
          options: [
            {
              label: r`$2$`,
              feedback: r`$2$ corresponde a apenas $1$ carbono quiral ($2^1=2$). Cada novo carbono quiral dobra o número de estereoisômeros.`,
            },
            {
              label: r`$4$`,
              correct: true,
              feedback: r`Isso mesmo! Pela regra $2^n$ com $n=2$ centros quirais distintos, temos $2^2=4$ estereoisômeros (dois pares de enantiômeros).`,
            },
            {
              label: r`$8$`,
              feedback: r`$8$ seria para $n=3$ carbonos quirais diferentes ($2^3=8$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quantas ligações o carbono faz?`, r`Tetravalente.`, [r`Quatro.`], r`$4$`),
      ex(r`Hibridização do carbono no eteno.`, r`Uma dupla.`, [r`Três regiões.`], r`$sp^2$`),
      ex(r`Função do $\mathrm{CH_3OH}$.`, r`$-\mathrm{OH}$ em carbono saturado.`, [r`Metanol.`], r`Álcool`),
      ex(r`Função do $\mathrm{CH_3COOH}$.`, r`$-\mathrm{COOH}$.`, [r`Ácido acético (etanoico).`], r`Ácido carboxílico`),
      ex(r`Nome de $\mathrm{CH_3CH_2CH_3}$.`, r`Três carbonos, só simples.`, [r`prop + an + o.`], r`Propano`),
    ],
    [
      ex(r`Nome de $\mathrm{CH_3CH=CHCH_3}$.`, r`Quatro carbonos, dupla no C2.`, [r`but + en, posição 2.`], r`But-2-eno`),
      ex(r`No 2-metilbutano, quantos carbonos primários, secundários e terciários?`, r`$\mathrm{CH_3-CH(CH_3)-CH_2-CH_3}$.`, [r`Três $\mathrm{CH_3}$ primários; o $\mathrm{CH_2}$ é secundário; o $\mathrm{CH}$ é terciário.`], r`$3$ primários, $1$ secundário, $1$ terciário`),
      ex(r`Função do $\mathrm{CH_3COCH_3}$.`, r`$\mathrm{C=O}$ no meio.`, [r`Propanona (acetona).`], r`Cetona`),
      ex(r`Função do $\mathrm{CH_3CHO}$.`, r`$-\mathrm{CHO}$ na ponta.`, [r`Etanal.`], r`Aldeído`),
      ex(r`Fórmulas moleculares do cicloexano e do benzeno.`, r`Anel de $6$ carbonos.`, [r`Cicloexano: saturado. Benzeno: três duplas alternadas.`], r`$\mathrm{C_6H_{12}}$ e $\mathrm{C_6H_6}$`),
    ],
    [
      ex(r`Quais os isômeros de $\mathrm{C_4H_{10}}$ e que isomeria é?`, r`Cadeia normal ou ramificada.`, [r`Butano e metilpropano.`], r`Isomeria de cadeia`),
      ex(r`Etanol e éter dimetílico ($\mathrm{C_2H_6O}$): que isomeria?`, r`Funções diferentes.`, [r`Álcool e éter.`], r`De função`),
      ex(r`But-2-eno tem isomeria cis/trans? E o but-1-eno?`, r`Ligantes em cada carbono da dupla.`, [r`But-2-eno: cada C da dupla tem $\mathrm{H}$ e $\mathrm{CH_3}$: sim. But-1-eno: o C1 tem dois H: não.`], r`Só o but-2-eno`),
      ex(r`O butan-2-ol tem carbono quiral?`, r`$\mathrm{CH_3-CH(OH)-CH_2-CH_3}$.`, [r`O C2 tem $\mathrm{H}$, $\mathrm{OH}$, $\mathrm{CH_3}$ e $\mathrm{C_2H_5}$: quatro diferentes.`], r`Sim (o C2)`),
      ex(r`Nome de $\mathrm{CH_3CH(CH_3)CH_2CH_3}$.`, r`Cadeia principal de $4$ carbonos com metila.`, [r`Metil no C2.`], r`2-metilbutano`),
    ],
    [
      ex(r`Uma molécula tem $2$ carbonos quirais diferentes (sem forma meso). Quantos estereoisômeros?`, r`$2^n$.`, [r`$2^2$.`], r`$4$`),
      ex(r`Nome de $\mathrm{CH_2=CH-CH_2OH}$.`, r`A função $-\mathrm{OH}$ manda na numeração.`, [r`OH no C1, dupla no C2.`], r`Prop-2-en-1-ol`),
      ex(r`Qual o éster formado por ácido acético e etanol?`, r`$-\text{ato de}\ -\text{ila}$.`, [r`Etanoato de etila.`], r`Etanoato de etila (acetato de etila)`),
      ex(r`Grau de insaturação do benzeno ($\mathrm{C_6H_6}$).`, r`$\frac{2C+2-H}{2}$.`, [r`$\frac{12+2-6}{2}$.`], r`$4$ (um anel e três duplas)`),
      ex(r`Classifique a amina $\mathrm{(CH_3)_2NH}$.`, r`Quantos carbonos ligados ao N.`, [r`Dois grupos metila.`], r`Secundária`),
    ],
  ],
  moreTopics: [],
};

export const reatividadeOrganica: Lesson = {
  slug: "reatividade-dos-compostos-organicos",
  title: "Reatividade dos Compostos Orgânicos",
  summary: "Efeitos eletrônicos, acidez e basicidade, e as reações de substituição, adição, eliminação e oxidação.",
  goals: [
    "Usar efeitos indutivo e de ressonância para comparar acidez e basicidade",
    "Reconhecer nucleófilos, eletrófilos e intermediários",
    "Prever produtos de adição (Markovnikov), substituição e eliminação",
    "Prever produtos de oxidação de álcoois",
  ],
  sections: [
    {
      id: "efeitos",
      title: "Efeitos eletrônicos e acidez",
      blocks: [
        {
          type: "text",
          text: r`Por que o ácido acético é ácido, o etanol quase não é, e a amida não é básica como a amina? A reatividade orgânica nasce de onde há excesso ou falta de elétrons — e dois mecanismos controlam essa distribuição: o **efeito indutivo** e a **ressonância**.`,
        },
        {
          type: "compare",
          title: "Efeito indutivo vs. Ressonância",
          left: {
            label: "Efeito indutivo (pelas ligações σ)",
            tone: "neutral",
            items: [
              r`Átomos eletronegativos ($\mathrm{F}$, $\mathrm{Cl}$, $\mathrm{O}$, $\mathrm{N}$) puxam elétrons através das ligações simples ($\sigma$).`,
              r`Enfraquece rápido com a distância.`,
              r`Grupos alquila ($-\mathrm{CH_3}$, $-\mathrm{C_2H_5}$) doam um pouco de elétrons.`,
            ],
          },
          right: {
            label: "Ressonância (espalha elétrons π e pares livres)",
            tone: "good",
            items: [
              r`Em duplas conjugadas ou pares livres vizinhos a ligações $\pi$, os elétrons se espalham por vários átomos ao mesmo tempo.`,
              r`Espalhar carga (positiva ou negativa) traz grande **estabilidade** à molécula ou ao íon.`,
            ],
          },
        },
        {
          type: "formula",
          title: "A regra de ouro da acidez e basicidade",
          text: r`Um ácido é tanto mais **forte** quanto mais **estável** for sua base conjugada: $$\text{Ácido carboxílico} > \text{Fenol} > \text{Álcool}.$$ Grupos **retiradores de elétrons** (como $-\mathrm{Cl}$ ou $-\mathrm{NO_2}$) estabilizam ainda mais a carga negativa da base conjugada e aumentam a acidez.`,
        },
        {
          type: "intuition",
          title: "Por que essa ordem funciona na prática?",
          text: r`No **carboxilato** ($\mathrm{RCOO^-}$), a carga negativa se divide igualmente entre **dois oxigênios** por ressonância. No **fenóxido**, a carga se espalha pelo anel benzênico (carbonos seguram carga pior que oxigênios). No **alcóxido** ($\mathrm{RO^-}$), não há ressonância e a carga fica concentrada num único oxigênio. Já nas **aminas** ($\mathrm{R-NH_2}$), o par livre do N está disponível para pegar $\mathrm{H^+}$ (básicas); nas **amidas** ($\mathrm{R-CONH_2}$), esse par entra em ressonância com o $\mathrm{C=O}$ e fica preso, tornando-as quase neutras.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Comparando a força ácida",
          open: true,
          statement: r`Coloque em ordem decrescente de acidez: ácido acético ($\mathrm{CH_3COOH}$), ácido cloroacético ($\mathrm{ClCH_2COOH}$), etanol ($\mathrm{CH_3CH_2OH}$) e fenol ($\mathrm{C_6H_5OH}$).`,
          understand: r`Para comparar a acidez sem tabela de $\mathrm{p}K_a$, analisamos a estabilidade da **base conjugada** que cada um forma ao perder um $\mathrm{H^+}$.`,
          steps: [
            r`**Separe os ácidos carboxílicos dos demais:** ambos geram carboxilatos com ressonância entre dois oxigênios, muito mais estáveis que fenóxido e etóxido.`,
            r`**Compare ácido cloroacético e ácido acético:** no cloroacetato ($\mathrm{ClCH_2COO^-}$), o átomo de $\mathrm{Cl}$ puxa elétrons por **efeito indutivo**, dispersando melhor a carga negativa e estabilizando o íon mais do que o $\mathrm{CH_3}$ do acetato.`,
            r`**Compare fenol e etanol:** o fenóxido estabiliza a carga negativa por ressonância no anel aromático, enquanto o etóxido concentra toda a carga em um único oxigênio.`,
          ],
          answer: r`Ácido cloroacético $>$ ácido acético $>$ fenol $>$ etanol`,
          takeaway: r`Ressonância em dois oxigênios ganha da ressonância no anel, e retiradores indutivos ($-\mathrm{Cl}$, $-\mathrm{F}$) sempre fortalecem o ácido.`,
        },
        {
          type: "warning",
          text: r`Não confunda o efeito sobre **acidez** com o efeito sobre **basicidade**: grupos retiradores de elétrons **aumentam a acidez** (estabilizam a carga negativa da base conjugada), mas **diminuem a basicidade** das aminas porque puxam os elétrons que o nitrogênio precisaria usar para capturar o $\mathrm{H^+}$.`,
        },
        {
          type: "checkpoint",
          question: r`Por que aminas ($\mathrm{CH_3CH_2NH_2}$) são básicas em água, enquanto amidas ($\mathrm{CH_3CONH_2}$) praticamente não têm caráter básico?`,
          options: [
            {
              label: r`Porque na amida o par de elétrons livre do nitrogênio está deslocalizado por ressonância com a carbonila ($\mathrm{C=O}$)`,
              correct: true,
              feedback: r`Exato! A ressonância ocupa o par livre do N entre o nitrogênio e o oxigênio, deixando-o indisponível para capturar $\mathrm{H^+}$.`,
            },
            {
              label: r`Porque o nitrogênio da amida não possui nenhum par de elétrons não ligante`,
              feedback: r`O par não ligante existe na fórmula de Lewis da amida, mas ele não fica localizado no N — participa da ressonância com o $\mathrm{C=O}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "reacoes",
      title: "Tipos de reação orgânica",
      blocks: [
        {
          type: "text",
          text: r`Quase toda reação orgânica ocorre entre quem doa e quem recebe elétrons: o **nucleófilo** é rico em elétrons ($\mathrm{OH^-}$, $\mathrm{NH_3}$, $\mathrm{H_2O}$, $\mathrm{Br^-}$) e doa um par; o **eletrófilo** é pobre em elétrons ($\mathrm{H^+}$, carbocátion, $\mathrm{NO_2^+}$) e recebe o par.`,
        },
        {
          type: "formula",
          title: "Estabilidade de carbocátions (a chave para Markovnikov e SN1)",
          text: r`$$\text{terciário }(3^\circ) > \text{secundário }(2^\circ) > \text{primário }(1^\circ) > \text{metila}.$$ Grupos alquila vizinhos doam elétrons e ajudam a aliviar a carga positiva do carbocátion.`,
        },
        {
          type: "intuition",
          title: "Por que Markovnikov e Zaitsev seguem a mesma lógica?",
          text: r`A natureza escolhe sempre o caminho mais estável. Na **adição** (Markovnikov), o $\mathrm{H^+}$ entra no carbono com mais hidrogênios justamente para deixar a carga positiva ($+$) no carbono **mais substituído**, onde o carbocátion é mais estável. Na **eliminação** (Zaitsev), sai o hidrogênio que forma a dupla $\mathrm{C=C}$ **mais substituída** (com mais grupos alquila ligados), que também é o alceno mais estável.`,
        },
        {
          type: "list",
          items: [
            r`**Adição (alcenos e alcinos):** a ligação $\pi$ abre e entram dois grupos. Pela regra de **Markovnikov**, o $\mathrm{H^+}$ vai para o carbono da dupla que **já tem mais hidrogênios**. *Exceção:* com **peróxidos**, o $\mathrm{HBr}$ segue via radicalar e dá o produto **anti-Markovnikov** (o $\mathrm{Br}$ entra no carbono menos substituído).`,
            r`**Eliminação:** sai uma molécula pequena (como $\mathrm{HBr}$ ou $\mathrm{H_2O}$) e forma-se uma dupla. Pela regra de **Zaitsev**, forma-se preferencialmente o alceno **mais substituído** (mais estável).`,
            r`**Substituição:** troca de um átomo ou grupo. Alcanos sofrem halogenação radicalar. Já o **benzeno** sofre **substituição eletrofílica** (nitração via $\mathrm{NO_2^+}$, halogenação) em vez de adição porque manter o anel aromático preserva sua enorme estabilidade por ressonância.`,
            r`**Oxidação de álcoois:** álcool **primário** oxida a **aldeído** e depois a **ácido carboxílico**; álcool **secundário** oxida a **cetona**; álcool **terciário não oxida** em condições brandas (falta $\mathrm{H}$ no carbono ligado ao $-\mathrm{OH}$).`,
          ],
        },
        {
          type: "compare",
          title: "Substituição no benzeno: quem orienta para orto/para ou meta?",
          left: {
            label: "Dirigentes orto/para (doadores de elétrons)",
            tone: "good",
            items: [
              r`Exemplos: $-\mathrm{OH}$, $-\mathrm{NH_2}$, $-\mathrm{OCH_3}$, $-\mathrm{CH_3}$ (e halogênios).`,
              r`Injetam densidade eletrônica no anel (exceto halogênios, que apenas orientam o/p) e direcionam o próximo eletrófilo às posições **orto** ($1{,}2$) e **para** ($1{,}4$).`,
            ],
          },
          right: {
            label: "Dirigentes meta (retiradores de elétrons)",
            tone: "neutral",
            items: [
              r`Exemplos: $-\mathrm{NO_2}$, $-\mathrm{COOH}$, $-\mathrm{SO_3H}$, $-\mathrm{CN}$, $-\mathrm{CHO}$.`,
              r`Puxam elétrons do anel, desativam o benzeno e direcionam o próximo eletrófilo para a posição **meta** ($1{,}3$).`,
            ],
          },
        },
        {
          type: "compare",
          title: "Substituição nucleofílica em haletos: SN2 vs. SN1",
          left: {
            label: "SN2 (uma etapa)",
            tone: "good",
            items: [
              r`Ataque do nucleófilo e saída do grupo ocorrem juntos, pelo lado oposto (**inversão** de configuração).`,
              r`Favorecida em carbonos **pouco impedidos**: $\mathrm{CH_3X} > 1^\circ > 2^\circ$ (não ocorre em $3^\circ$).`,
            ],
          },
          right: {
            label: "SN1 (duas etapas, via carbocátion)",
            tone: "neutral",
            items: [
              r`Primeiro sai o grupo formando um **carbocátion** plano; depois o nucleófilo ataca pelos dois lados (**mistura racêmica**).`,
              r`Favorecida em carbonos que geram carbocátions estáveis: **$3^\circ > 2^\circ$** (não ocorre em $1^\circ$ ou metila).`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Prevendo produtos de adição e eliminação",
          open: true,
          statement: r`Indique o produto orgânico principal em cada reação: (a) propeno ($\mathrm{CH_3-CH=CH_2}$) + $\mathrm{HBr}$ (sem peróxidos); (b) propeno + $\mathrm{HBr}$ com peróxidos; (c) 2-bromobutano com base forte (eliminação).`,
          understand: r`Em (a) e (b) ocorre adição à dupla do propeno (C1 tem $2\text{ H}$, C2 tem $1\text{ H}$). Em (c) ocorre eliminação formando um alceno, decidida pela regra de Zaitsev.`,
          steps: [
            r`**Item (a) — sem peróxidos (Markovnikov):** o $\mathrm{H^+}$ entra no $\mathrm{=CH_2}$ (carbono com mais H), formando o carbocátion secundário $\mathrm{CH_3-CH^+-CH_3}$; em seguida o $\mathrm{Br^-}$ entra no C2 $\to$ **2-bromopropano**.`,
            r`**Item (b) — com peróxidos (anti-Markovnikov):** no mecanismo radicalar, o radical $\mathrm{Br\cdot}$ entra no $\mathrm{=CH_2}$ para gerar o radical secundário mais estável no C2 $\to$ **1-bromopropano**.`,
            r`**Item (c) — eliminação do 2-bromobutano:** saindo o $\mathrm{Br}$ do C2, um $\mathrm{H}$ pode sair do C1 (dando but-1-eno) ou do C3 (dando but-2-eno). Pela regra de **Zaitsev**, predomina o alceno mais substituído $\to$ **but-2-eno**.`,
          ],
          answer: r`(a) 2-bromopropano; (b) 1-bromopropano; (c) but-2-eno`,
          pitfalls: [
            r`Aplicar o efeito peróxido (anti-Markovnikov) para $\mathrm{HCl}$ ou hidratação em meio ácido: essa inversão radicalar é característica do $\mathrm{HBr}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Oxidação de álcoois e orientação no benzeno",
          open: true,
          statement: r`Preveja o que se obtém ao: (a) oxidar etanol (álcool $1^\circ$), propan-2-ol (álcool $2^\circ$) e metilpropan-2-ol (álcool $3^\circ$); (b) nitrar o fenol ($\mathrm{C_6H_5OH}$) vs. nitrar o nitrobenzeno ($\mathrm{C_6H_5NO_2}$).`,
          understand: r`Na oxidação de álcoois, olhamos quantos hidrogênios estão ligados ao carbono que segura o $-\mathrm{OH}$. Na substituição aromática, olhamos se o grupo já presente no anel é doador (orto/para) ou retirador (meta).`,
          steps: [
            r`**Item (a) — oxidação dos três álcoois:** o etanol ($1^\circ$) oxida primeiro a **etanal** (aldeído) e, com oxidante forte, a **ácido acético**; o propan-2-ol ($2^\circ$) oxida a **propanona** (cetona); o metilpropan-2-ol ($3^\circ$) não tem H no carbono do $-\mathrm{OH}$, logo **não oxida**.`,
            r`**Item (b) — orientação no anel:** no fenol, o grupo $-\mathrm{OH}$ doa elétrons por ressonância $\to$ dirige o $\mathrm{NO_2^+}$ para as posições **orto** e **para**; no nitrobenzeno, o grupo $-\mathrm{NO_2}$ retira elétrons $\to$ dirige para a posição **meta**.`,
          ],
          answer: r`(a) Etanol $\to$ etanal/ácido acético; propan-2-ol $\to$ propanona; $3^\circ$ não oxida. (b) Fenol: orto/para; nitrobenzeno: meta`,
        },
        {
          type: "checkpoint",
          question: r`Um haleto de alquila **terciário** reage com água em uma substituição nucleofílica. Qual mecanismo ocorre e por quê?`,
          options: [
            {
              label: r`$S_N1$, porque o carbono terciário bloqueia o ataque traseiro e forma um carbocátion terciário estável`,
              correct: true,
              feedback: r`Perfeito! Os três grupos alquila criam impedimento estérico contra a $S_N2$ e ao mesmo tempo estabilizam o carbocátion intermediário da $S_N1$.`,
            },
            {
              label: r`$S_N2$, porque acontece em uma única etapa`,
              feedback: r`Em carbono terciário há grupos demais ao redor do carbono, impedindo fisicamente o ataque simultâneo por trás exigido pela $S_N2$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Diferencie nucleófilo e eletrófilo.`, r`Quem doa e quem recebe elétrons.`, [r`Nucleófilo doa um par; eletrófilo recebe.`], r`Nucleófilo: rico em elétrons; eletrófilo: pobre`),
      ex(r`Qual reação é típica dos alcenos?`, r`A dupla abre.`, [r`Adição.`], r`Adição`),
      ex(r`Qual reação é típica do benzeno?`, r`O anel se mantém.`, [r`Substituição eletrofílica.`], r`Substituição`),
      ex(r`Ordene a estabilidade dos carbocátions.`, r`Mais grupos alquila, mais estável.`, [r`Terciário $>$ secundário $>$ primário.`], r`$3^\circ>2^\circ>1^\circ$`),
      ex(r`Produto principal de $\mathrm{HBr}$ + propeno.`, r`Markovnikov.`, [r`O H vai para o $\mathrm{CH_2}$; o Br, para o carbono do meio.`], r`2-bromopropano`),
    ],
    [
      ex(r`Características do mecanismo $S_N2$.`, r`Uma etapa.`, [r`Ataque e saída simultâneos, pelo lado oposto.`], r`Uma etapa, inversão, prefere carbono pouco impedido`),
      ex(r`Características do $S_N1$.`, r`Intermediário.`, [r`Forma carbocátion; prefere carbono terciário; racemiza.`], r`Duas etapas, carbocátion, terciário`),
      ex(r`2-bromobutano com base forte: qual alceno predomina?`, r`Zaitsev.`, [r`O mais substituído.`], r`But-2-eno`),
      ex(r`Ordene a acidez: ácido acético, fenol, etanol.`, r`Estabilidade da base conjugada.`, [r`Carboxilato (ressonância com dois O) $>$ fenóxido (ressonância no anel) $>$ etóxido.`], r`Ácido acético $>$ fenol $>$ etanol`),
      ex(r`Por que o ácido cloroacético é mais forte que o acético?`, r`Efeito indutivo.`, [r`O Cl puxa elétrons e estabiliza o carboxilato.`], r`Efeito indutivo retirador do Cl`),
    ],
    [
      ex(r`Hidratação do propeno em meio ácido: produto?`, r`Markovnikov.`, [r`O OH vai para o carbono do meio.`], r`Propan-2-ol`),
      ex(r`Na nitração do benzeno, quem é o eletrófilo?`, r`$\mathrm{HNO_3+H_2SO_4}$.`, [r`Íon nitrônio.`], r`$\mathrm{NO_2^+}$`),
      ex(r`O $-\mathrm{OH}$ do fenol dirige para onde? E o $-\mathrm{NO_2}$?`, r`Doador ou retirador.`, [r`$-\mathrm{OH}$ doa por ressonância; $-\mathrm{NO_2}$ retira.`], r`$-\mathrm{OH}$: orto/para; $-\mathrm{NO_2}$: meta`),
      ex(r`Por que aminas são básicas e amidas quase não?`, r`O par livre do N.`, [r`Na amida, o par livre do N fica em ressonância com o $\mathrm{C=O}$ e não está disponível.`], r`Ressonância na amida`),
      ex(r`O que dá a oxidação de etanol, propan-2-ol e metilpropan-2-ol?`, r`Primário, secundário, terciário.`, [r`Etanol: etanal e depois ácido acético. Propan-2-ol: propanona. Terciário: não oxida.`], r`Ácido (via aldeído); cetona; nada`),
    ],
    [
      ex(r`$\mathrm{HBr}$ + propeno na presença de peróxidos: produto?`, r`Anti-Markovnikov (radicalar).`, [r`O Br vai para o carbono da ponta.`], r`1-bromopropano`),
      ex(r`Ordene a reatividade em $S_N2$: $\mathrm{CH_3Br}$, brometo primário, secundário, terciário.`, r`Impedimento estérico.`, [r`Quanto menos grupos em volta, mais fácil o ataque por trás.`], r`$\mathrm{CH_3Br}>1^\circ>2^\circ>3^\circ$`),
      ex(r`Produtos da ozonólise (com redução) do but-2-eno.`, r`A dupla é cortada e vira $\mathrm{C=O}$ dos dois lados.`, [r`$\mathrm{CH_3CH=CHCH_3}\to2\,\mathrm{CH_3CHO}$.`], r`Duas moléculas de etanal`),
      ex(r`A esterificação é reversível. Como aumentar o rendimento do éster?`, r`Le Chatelier.`, [r`Usar excesso de um reagente ou retirar a água formada.`], r`Excesso de reagente ou retirar água`),
      ex(r`Por que o ânion carboxilato é tão estável?`, r`Onde fica a carga negativa.`, [r`A carga se divide igualmente entre os dois oxigênios por ressonância.`], r`Ressonância entre dois oxigênios`),
    ],
  ],
  moreTopics: [],
};
