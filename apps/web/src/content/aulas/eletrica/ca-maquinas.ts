import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const caMonofasico: Lesson = {
  slug: "circuitos-ca-monofasicos",
  title: "Circuitos CA Monofásicos",
  summary: "Senoides, valor eficaz, fasores, impedância, potências ativa, reativa e aparente, fator de potência e ressonância.",
  goals: [
    "Representar senoides por fasores e usar valores eficazes",
    "Calcular impedâncias de R, L e C e associá-las",
    "Calcular potências e o fator de potência",
    "Corrigir o fator de potência e analisar ressonância",
  ],
  sections: [
    {
      id: "fasores",
      title: "Senoides, valor eficaz e fasores",
      blocks: [
        {
          type: "text",
          text: r`Em corrente alternada (CA), as tensões e correntes oscilam no tempo segundo uma senoide: $v(t)=V_m\cos(\omega t+\phi)$, onde $V_m$ é o **valor de pico** (amplitude), $\phi$ é a **fase inicial** e $\omega=2\pi f$ é a **frequência angular** (na rede brasileira de $f=60\text{ Hz}$, temos $\omega=120\pi\approx 377\text{ rad/s}$).`,
        },
        {
          type: "text",
          text: r`Resolver equações diferenciais cheias de $\cos(\omega t+\phi)$ diretamente no tempo seria um trabalho enorme. Por isso, usamos duas ferramentas que simplificam tudo: o **valor eficaz (RMS)** para medir a intensidade real da onda e os **fasores** para trocar derivadas e integrais por álgebra com números complexos.`,
        },
        {
          type: "formula",
          title: "Valor eficaz (RMS)",
          text: r`$$V = \frac{V_m}{\sqrt{2}} \approx 0{,}707\,V_m, \qquad I = \frac{I_m}{\sqrt{2}} \approx 0{,}707\,I_m$$ O valor eficaz é o valor de corrente contínua que produziria o **mesmo aquecimento** em um resistor. Por isso, uma tomada de $127\text{ V}$ (valor eficaz) atinge picos de $V_m = 127\sqrt{2}\approx 180\text{ V}$, e uma de $220\text{ V}$ chega a $\approx 311\text{ V}$.`,
        },
        {
          type: "intuition",
          title: "O que é um fasor?",
          text: r`Como todo o circuito linear em regime permanente oscila na **mesma frequência $\omega$**, não precisamos ficar carregando $\cos(\omega t+\dots)$ em toda linha de conta. O **fasor** $\mathbf{V}=V\angle\phi$ congela o vetor girante no instante $t=0$, guardando só o valor eficaz $V$ e o ângulo $\phi$. A grande mágica é que derivar no tempo vira multiplicar por $j\omega$ (e integrar vira dividir por $j\omega$), onde $j=\sqrt{-1}$ (na elétrica usamos $j$ para não confundir com corrente $i$).`,
        },
        {
          type: "formula",
          title: "Impedâncias de R, L e C",
          text: r`$$Z_R = R, \qquad Z_L = j\omega L = jX_L, \qquad Z_C = \frac{1}{j\omega C} = -jX_C$$ Aqui, $X_L = \omega L$ é a **reatância indutiva** (cresce com a frequência) e $X_C = \dfrac{1}{\omega C}$ é a **reatância capacitiva** (diminui com a frequência), ambas medidas em ohms ($\Omega$). A **impedância total** tem a forma $Z = R + jX = |Z|\angle\theta$, e a Lei de Ohm continua valendo em fasores: $\mathbf{V} = Z\,\mathbf{I}$.`,
        },
        {
          type: "compare",
          title: "Indutor vs. Capacitor no domínio fasorial",
          left: {
            label: "Indutor (reatância +jωL)",
            tone: "neutral",
            items: [
              r`Como $v=L\,di/dt$, a tensão se adianta $90^\circ$ — logo a corrente fica $90^\circ$ **atrasada** da tensão.`,
              r`Em CC ($\omega=0$), $X_L=0$: age como um **curto-circuito**.`,
              r`Em altas frequências, $X_L$ cresce e tende a **bloquear** a corrente.`,
            ],
          },
          right: {
            label: "Capacitor (reatância −j/ωC)",
            tone: "neutral",
            items: [
              r`Como $i=C\,dv/dt$, a corrente fica $90^\circ$ **adiantada** em relação à tensão.`,
              r`Em CC ($\omega=0$), $X_C\to\infty$: age como um **circuito aberto**.`,
              r`Em altas frequências, $X_C$ cai e deixa a corrente passar facilmente.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Resolvendo um circuito RL série com fasores",
          open: true,
          statement: r`Uma fonte de tensão eficaz $\mathbf{V}=100\angle 0^\circ\text{ V}$ a $60\text{ Hz}$ alimenta uma carga com resistência $R=3\ \Omega$ em série com uma reatância indutiva $X_L=4\ \Omega$. Determine a impedância na forma polar, a corrente fasorial $\mathbf{I}$ e diga se a corrente está adiantada ou atrasada.`,
          understand: r`Em série, somamos as impedâncias na forma retangular ($R+jX_L$). Depois, para dividir $\mathbf{V}/Z$, é bem mais rápido converter $Z$ para a forma polar ($|Z|\angle\theta$).`,
          steps: [
            r`**Escreva a impedância total:** $Z = R + jX_L = 3 + j4\ \Omega$.`,
            r`**Converta $Z$ para a forma polar:** o módulo é $|Z|=\sqrt{3^2+4^2}=\sqrt{25}=5\ \Omega$, e o ângulo é $\theta=\arctg\left(\dfrac{4}{3}\right)\approx 53{,}1^\circ$. Logo, $Z=5\angle 53{,}1^\circ\ \Omega$.`,
            r`**Aplique a Lei de Ohm fasorial:** dividimos os módulos e subtraímos os ângulos: $$\mathbf{I} = \frac{\mathbf{V}}{Z} = \frac{100\angle 0^\circ}{5\angle 53{,}1^\circ} = 20\angle(0^\circ - 53{,}1^\circ) = 20\angle{-53{,}1^\circ}\text{ A}.$$`,
          ],
          answer: r`$Z = 5\angle 53{,}1^\circ\ \Omega$ e $\mathbf{I} = 20\angle{-53{,}1^\circ}\text{ A}$ (corrente **atrasada** de $53{,}1^\circ$ em relação à tensão)`,
          pitfalls: [
            r`Esquecer de subtrair o ângulo do denominador na divisão polar ($\angle 0^\circ / \angle 53{,}1^\circ$ dá $\angle{-53{,}1^\circ}$, e não $+53{,}1^\circ$).`,
            r`Confundir valor eficaz com valor de pico: aqui $\mathbf{V}$ já foi dado em valor eficaz, então $\mathbf{I}$ também sai em valor eficaz.`,
          ],
          takeaway: r`Use a forma retangular ($R+jX$) para **somar** impedâncias em série e a forma polar ($|Z|\angle\theta$) para **multiplicar ou dividir** na Lei de Ohm.`,
        },
        {
          type: "checkpoint",
          question: r`Uma impedância vale $Z = 10 - j10\ \Omega$. Em relação à tensão aplicada, a corrente nessa carga está:`,
          options: [
            {
              label: r`Adiantada $45^\circ$, pois a carga é capacitiva`,
              correct: true,
              feedback: r`Exato! O sinal negativo ($-j10$) indica reatância capacitiva, então $Z = 10\sqrt{2}\angle{-45^\circ}\ \Omega$. Ao dividir $\mathbf{V}/Z$, o ângulo da corrente ganha $-(-45^\circ) = +45^\circ$: corrente adiantada.`,
            },
            {
              label: r`Atrasada $45^\circ$, pois o ângulo de $Z$ é $-45^\circ$`,
              feedback: r`Cuidado! O ângulo da impedância é $-45^\circ$, mas $\mathbf{I} = \mathbf{V}/Z$, o que inverte o sinal do ângulo na divisão. Corrente com ângulo positivo está adiantada.`,
            },
            {
              label: r`Em fase com a tensão, pois $|R| = |X_C|$`,
              feedback: r`Só fica em fase quando a parte imaginária é zero ($X=0$). Aqui $R=10$ e $X=-10$ formam um ângulo de $-45^\circ$, não $0^\circ$.`,
            },
          ],
        },
      ],
    },
    {
      id: "potencia",
      title: "Potências ativa, reativa, aparente e fator de potência",
      blocks: [
        {
          type: "text",
          text: r`Em corrente contínua, potência é simplesmente $P=VI$. Já em CA, quando tensão e corrente estão defasadas de um ângulo $\phi$, parte da energia é realmente transformada em trabalho ou calor, enquanto outra parte apenas **vai e volta** entre a fonte e os campos magnéticos (indutores) e elétricos (capacitores) a cada meio ciclo.`,
        },
        {
          type: "intuition",
          title: "A analogia clássica do copo de chope",
          text: r`Pense na potência como um copo de chope: a **potência ativa $P$** (em watts, $\text{W}$) é o líquido — é o que realmente realiza trabalho útil no eixo do motor ou aquece o chuveiro. A **potência reativa $Q$** (em $\text{var}$) é a espuma — não mata a sede, mas é necessária para sustentar o campo magnético dos motores. Já a **potência aparente $|S|$** (em $\text{VA}$) é o tamanho total do copo: é ela que define a espessura dos cabos e a capacidade dos transformadores.`,
        },
        {
          type: "formula",
          title: "Potência complexa e triângulo de potências",
          text: r`$$S = \mathbf{V}\mathbf{I}^* = P + jQ, \qquad P = VI\cos\phi\ (\text{W}), \qquad Q = VI\sen\phi\ (\text{var}), \qquad |S| = VI = \sqrt{P^2+Q^2}\ (\text{VA})$$ Aqui, $V$ e $I$ são valores eficazes e $\phi = \theta_v - \theta_i$ é o ângulo da impedância. Definimos o **fator de potência** como: $$\text{FP} = \cos\phi = \frac{P}{|S|}.$$`,
        },
        {
          type: "warning",
          text: r`Na fórmula $S=\mathbf{V}\mathbf{I}^*$, o asterisco significa **conjugado complexo** da corrente (troque o sinal do ângulo de $\mathbf{I}$). Se você esquecer o conjugado e fizer $\mathbf{V}\mathbf{I}$, o sinal de $Q$ sai invertido! Com o conjugado, cargas **indutivas** (corrente atrasada, $\phi>0$) têm **$Q>0$** e FP atrasado; cargas **capacitivas** têm **$Q<0$** e FP adiantado.`,
        },
        {
          type: "text",
          text: r`Por que um fator de potência baixo é um problema? Para entregar a mesma potência útil $P$, a corrente exigida é $I = \dfrac{P}{V\cos\phi}$. Se $\cos\phi$ é pequeno, a rede precisa enviar **mais corrente** para fazer o mesmo trabalho — o que aumenta as perdas $RI^2$ nos cabos, causa queda de tensão e sobrecarrega transformadores. Por isso, concessionárias cobram multa quando o FP cai abaixo do mínimo (no Brasil, $0{,}92$).`,
        },
        {
          type: "formula",
          title: "Correção do fator de potência com capacitores",
          text: r`$$Q_C = P(\tg\phi_1 - \tg\phi_2), \qquad C = \frac{Q_C}{\omega V^2}$$ Colocando um capacitor em paralelo com a carga indutiva, o capacitor fornece potência reativa local ($-Q_C$), reduzindo $Q$ puxado da rede de $Q_1=P\tg\phi_1$ para $Q_2=P\tg\phi_2$ **sem alterar a potência ativa $P$** da carga.`,
        },
        {
          type: "recipe",
          title: "Roteiro para corrigir o fator de potência",
          steps: [
            r`Encontre os ângulos inicial e desejado: $\phi_1 = \arccos(\text{FP}_1)$ e $\phi_2 = \arccos(\text{FP}_2)$.`,
            r`Calcule os $\tg\phi$ correspondentes (lembre que $\tg\phi = \dfrac{\sen\phi}{\cos\phi}$ e $\sen\phi=\sqrt{1-\cos^2\phi}$).`,
            r`Ache a potência reativa do banco de capacitores: $Q_C = P(\tg\phi_1 - \tg\phi_2)$, com $P$ em watts.`,
            r`Converta $Q_C$ para capacitância com $C = \dfrac{Q_C}{\omega V^2}$, usando $V$ eficaz e $\omega = 2\pi f$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Correção de FP de um motor",
          open: true,
          statement: r`Um motor consome $P=10\text{ kW}$ com fator de potência $\text{FP}_1=0{,}6$ atrasado, ligado em $V=220\text{ V}$ eficazes e $f=60\text{ Hz}$. Calcule a potência reativa $Q_C$ necessária para elevar o FP para $\text{FP}_2=0{,}95$ atrasado e a capacitância $C$ correspondente.`,
          understand: r`O motor continua precisando dos mesmos $10\text{ kW}$ ativos. O capacitor em paralelo vai "compensar" parte da potência reativa indutiva do motor para diminuir o ângulo $\phi$ de $\phi_1$ até $\phi_2$.`,
          steps: [
            r`**Ache $\tg\phi_1$ e $\tg\phi_2$:** para $\cos\phi_1=0{,}6$, temos $\sen\phi_1=0{,}8$, logo $\tg\phi_1 = \dfrac{0{,}8}{0{,}6} = 1{,}333$. Para $\cos\phi_2=0{,}95$, temos $\phi_2\approx 18{,}19^\circ$ e $\tg\phi_2\approx 0{,}329$.`,
            r`**Calcule $Q_C$:** substituindo $P=10\,000\text{ W}$, $$Q_C = 10\,000\cdot(1{,}333 - 0{,}329) = 10\,040\text{ var} \approx 10\text{ kvar}.$$`,
            r`**Calcule a capacitância $C$:** com $\omega = 2\pi\cdot 60 \approx 377\text{ rad/s}$ e $V=220\text{ V}$, $$C = \frac{10\,040}{377\cdot 220^2} = \frac{10\,040}{18\,246\,800} \approx 5{,}50\times 10^{-4}\text{ F} = 550\ \mu\text{F}.$$`,
          ],
          answer: r`$Q_C \approx 10\text{ kvar}$ e $C \approx 550\ \mu\text{F}$`,
          pitfalls: [
            r`Usar $P$ em $\text{kW}$ dentro de $C = \dfrac{Q_C}{\omega V^2}$ sem converter para $\text{var}$ (daria uma capacitância $1000$ vezes menor!).`,
            r`Trocar $V$ pelo valor de pico: a fórmula usa a tensão **eficaz** nos terminais do capacitor.`,
          ],
          takeaway: r`O capacitor em paralelo não muda a potência ativa $P$ nem a corrente *dentro* do motor — ele reduz apenas a corrente que vem da **linha** de alimentação.`,
        },
        {
          type: "checkpoint",
          question: r`Ao instalar um capacitor em paralelo para corrigir o fator de potência de um motor, o que acontece com a potência ativa $P$ consumida pelo motor?`,
          options: [
            {
              label: r`Permanece a mesma, mas a corrente puxada da rede diminui`,
              correct: true,
              feedback: r`Correto! O capacitor não realiza trabalho mecânico e o motor continua recebendo a mesma tensão $V$, então $P$ não muda. O que cai é $Q$ total visto pela rede e, consequentemente, a corrente de linha.`,
            },
            {
              label: r`Aumenta, porque o capacitor injeta energia ativa no motor`,
              feedback: r`Um capacitor ideal não gera nem consome potência ativa ($P_C=0$); ele só troca potência reativa $Q$ com o indutor do motor.`,
            },
          ],
        },
      ],
    },
    {
      id: "ressonancia",
      title: "Ressonância e máxima transferência de potência",
      blocks: [
        {
          type: "text",
          text: r`Quando um circuito tem indutância e capacitância juntas, a reatância indutiva $+X_L = \omega L$ cresce com a frequência e a capacitiva $-X_C = -\dfrac{1}{\omega C}$ diminui. Inevitavelmente, existe uma frequência especial em que as duas têm exatamente o mesmo módulo e se cancelam: é a **ressonância**.`,
        },
        {
          type: "formula",
          title: "Frequência de ressonância e fator de qualidade",
          text: r`$$\omega_0 = \frac{1}{\sqrt{LC}}\ (\text{rad/s}), \qquad f_0 = \frac{1}{2\pi\sqrt{LC}}\ (\text{Hz}), \qquad Q_0 = \frac{\omega_0 L}{R} = \frac{1}{\omega_0 R C}$$ Na ressonância, $X_L = X_C$, a parte imaginária da impedância desaparece e o circuito fica puramente resistivo ($\text{FP}=1$). O número adimensional $Q_0$ (**fator de qualidade**) mede o quão "afiado" é o pico da ressonância.`,
        },
        {
          type: "compare",
          title: "RLC Série vs. RLC Paralelo na ressonância",
          left: {
            label: "RLC Série",
            tone: "neutral",
            items: [
              r`Impedância $Z=R+j(X_L-X_C)$ atinge o valor **mínimo** ($Z=R$).`,
              r`A corrente fica **máxima** para uma tensão fixa.`,
              r`Atenção: as tensões individuais em $L$ e $C$ valem $Q_0\cdot V$ (em oposição de fase) e podem superar em muito a tensão da fonte!`,
            ],
          },
          right: {
            label: "RLC Paralelo",
            tone: "neutral",
            items: [
              r`A impedância equivalente atinge o valor **máximo** ($Z=R$).`,
              r`A corrente puxada da fonte fica **mínima** (a energia fica circulando entre $L$ e $C$).`,
              r`É a base de filtros rejeita-faixa e circuitos sintonizados.`,
            ],
          },
        },
        {
          type: "formula",
          title: "Máxima transferência de potência em CA",
          text: r`$$Z_L = Z_{\text{th}}^*$$ Para uma fonte com impedância de Thévenin $Z_{\text{th}} = R_{\text{th}} + jX_{\text{th}}$, a carga que extrai a **maior potência ativa** possível é o **conjugado** $Z_L = R_{\text{th}} - jX_{\text{th}}$.`,
        },
        {
          type: "intuition",
          title: "Por que o conjugado maximiza a potência?",
          text: r`Duas ideias juntas: primeiro, a parte imaginária $-jX_{\text{th}}$ da carga cancela exatamente $+jX_{\text{th}}$ da fonte (colocando a malha em **ressonância**, para não haver desperdício de corrente com reatância). Depois, sobra só a parte resistiva, onde $R_L = R_{\text{th}}$ dá a máxima transferência exatamente como em CC.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Ressonância em um RLC série",
          open: true,
          statement: r`Um circuito RLC série tem $R=10\ \Omega$, $L=0{,}2\text{ H}$ e $C=50\ \mu\text{F}$, alimentado por $100\text{ V}$ eficazes. Calcule a frequência de ressonância $f_0$, a corrente na ressonância, o fator de qualidade $Q_0$ e a tensão sobre o indutor.`,
          understand: r`Na ressonância, as reatâncias $X_L$ e $X_C$ se anulam na soma da impedância total ($Z=R$), mas continuam existindo individualmente nos terminais de $L$ e de $C$.`,
          steps: [
            r`**Calcule $\omega_0$ e $f_0$:** com $L=0{,}2\text{ H}$ e $C=50\times 10^{-6}\text{ F}$, $$LC = 0{,}2\cdot 50\times 10^{-6} = 10^{-5}\ \text{s}^2 \implies \omega_0 = \frac{1}{\sqrt{10^{-5}}} \approx 316{,}2\text{ rad/s}.$$ Dividindo por $2\pi$, temos $f_0 = \dfrac{316{,}2}{2\pi} \approx 50{,}3\text{ Hz}$.`,
            r`**Ache a corrente na ressonância:** como $X_L = X_C$, $Z=R=10\ \Omega$. Logo, $$I = \frac{V}{R} = \frac{100}{10} = 10\text{ A}.$$`,
            r`**Calcule $Q_0$ e $V_L$:** a reatância indutiva vale $X_L = \omega_0 L \approx 316{,}2\cdot 0{,}2 \approx 63{,}2\ \Omega$. Então: $$Q_0 = \frac{\omega_0 L}{R} \approx \frac{63{,}2}{10} = 6{,}32, \qquad V_L = I\cdot X_L = 10\cdot 63{,}2 = 632\text{ V}.$$`,
          ],
          answer: r`$f_0 \approx 50{,}3\text{ Hz}$, $I = 10\text{ A}$, $Q_0 \approx 6{,}32$ e $V_L \approx 632\text{ V}$`,
          pitfalls: [
            r`Achar que $V_L$ e $V_C$ valem zero na ressonância! Elas podem ser muito maiores que a tensão da fonte ($632\text{ V}$ contra $100\text{ V}$), mas são opostas ($+j632\text{ V}$ e $-j632\text{ V}$) e se cancelam na soma.`,
          ],
          takeaway: r`Na ressonância série, $Z$ cai para $R$, a corrente dispara e $V_L = V_C = Q_0 V$ — atenção com sobretensões nos componentes!`,
        },
        {
          type: "checkpoint",
          question: r`Um amplificador tem impedância de saída $Z_{\text{th}} = 4 + j3\ \Omega$. Qual carga $Z_L$ recebe a máxima potência ativa possível?`,
          options: [
            {
              label: r`$Z_L = 4 + j3\ \Omega$`,
              feedback: r`Cuidado! Igualar $Z_L = Z_{\text{th}}$ deixa a parte reativa somar ($+j6\ \Omega$), reduzindo a corrente e a potência ativa.`,
            },
            {
              label: r`$Z_L = 4 - j3\ \Omega$`,
              correct: true,
              feedback: r`Perfeito! É o conjugado $Z_{\text{th}}^*$: o $-j3$ cancela o $+j3$ da fonte (ressonância) e $4\ \Omega$ casa com $4\ \Omega$.`,
            },
            {
              label: r`$Z_L = 5\ \Omega$ (puramente resistivo)`,
              feedback: r`Com $Z_L = 5\ \Omega$, ainda sobra a reatância $+j3\ \Omega$ da fonte limitando a corrente. O conjugado $4-j3\ \Omega$ transfere mais potência.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Valor eficaz de uma senoide de pico $311$ V.`, r`$\frac{V_m}{\sqrt2}$.`, [r`$\frac{311}{1{,}414}$.`], r`$\approx220$ V`),
      ex(r`Reatância de $0{,}1$ H a $60$ Hz.`, r`$\omega L$.`, [r`$377\cdot0{,}1$.`], r`$\approx37{,}7$ Ω`),
      ex(r`Reatância de $100$ μF a $60$ Hz.`, r`$\frac{1}{\omega C}$.`, [r`$\frac{1}{377\cdot10^{-4}}$.`], r`$\approx26{,}5$ Ω`),
      ex(r`Defina fator de potência.`, r`Cosseno.`, [r`$\cos\phi=\frac{P}{|S|}$.`], r`$FP=\cos\phi=P/S$`),
      ex(r`No capacitor, a corrente está adiantada ou atrasada?`, r`$i=C\,dv/dt$.`, [r`Adiantada $90^\circ$.`], r`Adiantada`),
    ],
    [
      ex(r`$Z=3+j4$ Ω. Módulo, ângulo e FP.`, r`$\sqrt{9+16}$; $\arctan\frac43$.`, [r`$5$ Ω, $53{,}1^\circ$, $\cos=0{,}6$.`], r`$5\angle53{,}1^\circ$ Ω, FP $0{,}6$ indutivo`),
      ex(r`Essa carga em $100$ V. Corrente e potências?`, r`$I=\frac{V}{|Z|}$.`, [r`$I=20$ A; $P=I^2R=1200$ W; $Q=I^2X=1600$ var.`], r`$P=1{,}2$ kW, $Q=1{,}6$ kvar, $S=2$ kVA`),
      ex(r`Frequência de ressonância de $L=0{,}1$ H e $C=100$ μF.`, r`$\frac{1}{\sqrt{LC}}$.`, [r`$\omega_0=\frac{1}{\sqrt{10^{-5}}}\approx316$ rad/s.`], r`$\approx50$ Hz`),
      ex(r`Some os fasores $3\angle0^\circ$ e $4\angle90^\circ$.`, r`Forma retangular.`, [r`$3+j4$.`], r`$5\angle53{,}1^\circ$`),
      ex(r`Unidade de potência reativa.`, r`Volt-ampère reativo.`, [r`var.`], r`var`),
    ],
    [
      ex(r`Carga de $10$ kW com FP $0{,}6$. Quantos kvar para chegar a $0{,}95$?`, r`$\tan\phi_1=1{,}333$; $\tan\phi_2\approx0{,}329$.`, [r`$10(1{,}333-0{,}329)$.`], r`$\approx10$ kvar`),
      ex(r`Capacitância para $10$ kvar em $220$ V, $60$ Hz.`, r`$\frac{Q}{\omega V^2}$.`, [r`$\frac{10\,050}{377\cdot48\,400}$.`], r`$\approx551$ μF`),
      ex(r`Por que FP baixo é ruim?`, r`Mesma potência útil.`, [r`Exige mais corrente, aumentando perdas e a capacidade necessária dos cabos e transformadores.`], r`Mais corrente para a mesma potência`),
      ex(r`Impedância de $R=10$ Ω em paralelo com $X_C=10$ Ω.`, r`$\frac{Z_1Z_2}{Z_1+Z_2}$.`, [r`$\frac{-j100}{10-j10}=\frac{-j100(10+j10)}{200}$.`], r`$5-j5$ Ω`),
      ex(r`Num RLC série em ressonância, a impedância vale...`, r`Reatâncias se cancelam.`, [r`Só $R$.`], r`$R$ (mínima)`),
    ],
    [
      ex(r`Motor de $5$ kW com FP $0{,}8$ e resistência de $3$ kW. FP total?`, r`Some $P$ e $Q$.`, [r`$Q_{motor}=5\tan(36{,}9^\circ)=3{,}75$ kvar; $P=8$ kW.`, r`$S=\sqrt{64+14{,}1}\approx8{,}84$.`], r`$\approx0{,}905$`),
      ex(r`Condição de máxima transferência de potência em CA.`, r`Conjugado.`, [r`$Z_L=Z_{th}^*$.`], r`$Z_L=Z_{th}^*$`),
      ex(r`Fator de qualidade de um RLC série com $\omega_0L=50$ Ω e $R=5$ Ω.`, r`$\frac{\omega_0L}{R}$.`, [r`$10$.`], r`$Q=10$`),
      ex(r`O que é a potência aparente?`, r`Módulo de $S$.`, [r`Produto $VI$ dos valores eficazes, em VA; dimensiona equipamentos.`], r`$|S|=VI$`),
      ex(r`Carga com corrente atrasada $30^\circ$ da tensão. Indutiva ou capacitiva?`, r`Atraso.`, [r`Corrente atrasada é característica de indutores.`], r`Indutiva`),
    ],
  ],
  moreTopics: [],
};

export const caTrifasico: Lesson = {
  slug: "circuitos-ca-trifasicos",
  title: "Circuitos CA Trifásicos",
  summary: "Sistemas trifásicos, ligações estrela e triângulo, relações de linha e fase, potência e medição.",
  goals: [
    "Relacionar grandezas de linha e de fase em estrela e triângulo",
    "Calcular correntes e potências em cargas equilibradas",
    "Converter entre estrela e triângulo",
    "Medir potência pelo método dos dois wattímetros",
  ],
  sections: [
    {
      id: "sistema",
      title: "Sistema trifásico, estrela (Y) e triângulo (Δ)",
      blocks: [
        {
          type: "text",
          text: r`Praticamente toda geração, transmissão e indústria funciona em **sistema trifásico**: três tensões senoidais de mesma amplitude e frequência, defasadas de $120^\circ$ entre si ($0^\circ$, $-120^\circ$ e $+120^\circ$). Por quê? Primeiro, a soma instantânea de três senoides equilibradas a $120^\circ$ é **zero** — logo, numa carga equilibrada, as correntes de retorno se cancelam no neutro e três fios levam o triplo da potência de um circuito monofásico (economizando muito cobre). Segundo, um sistema trifásico entrega potência constante sem pulsação e cria naturalmente um campo magnético girante nos motores.`,
        },
        {
          type: "intuition",
          title: "Grandeza de fase vs. grandeza de linha",
          text: r`Antes de decorar fórmulas, separe bem os dois conceitos: **grandeza de fase** ($V_f, I_f$) é o que existe diretamente *em cima de um único enrolamento ou impedância* da carga/fonte. **Grandeza de linha** ($V_L, I_L$) é o que você mede *nos cabos externos* que conectam a fonte à carga ($V_L$ entre dois fios de fase; $I_L$ dentro de um fio da linha).`,
        },
        {
          type: "compare",
          title: "Ligação Estrela (Y) vs. Ligação Triângulo (Δ)",
          left: {
            label: "Estrela (Y)",
            tone: "neutral",
            items: [
              r`Tem um ponto central comum (o **neutro**).`,
              r`O fio da linha entra direto no ramo, então **$I_L = I_f$**.`,
              r`A tensão entre duas linhas é a diferença fasorial de duas fases a $120^\circ$: **$V_L = \sqrt{3}\,V_f$** (ex.: $127/220\text{ V}$ e $220/380\text{ V}$).`,
            ],
          },
          right: {
            label: "Triângulo (Δ)",
            tone: "neutral",
            items: [
              r`Não tem neutro; as três impedâncias formam um anel fechado.`,
              r`Cada impedância fica ligada direto entre duas linhas, então **$V_L = V_f$**.`,
              r`Cada fio alimenta dois ramos defasados: **$I_L = \sqrt{3}\,I_f$**.`,
            ],
          },
        },
        {
          type: "formula",
          title: "Equivalência Estrela ↔ Triângulo (cargas equilibradas)",
          text: r`$$Z_Y = \frac{Z_\Delta}{3} \qquad \Longleftrightarrow \qquad Z_\Delta = 3\,Z_Y$$ Converter uma carga $\Delta$ equilibrada para $Y$ permite reduzir todo o sistema trifásico a um único **circuito monofásico equivalente** (uma fase + neutro virtual) e resolver tudo com a Lei de Ohm comum!`,
        },
        {
          type: "recipe",
          title: "Como resolver circuitos trifásicos equilibrados sem erro",
          steps: [
            r`Identifique a tensão de linha $V_L$ da rede e o tipo de ligação da carga ($Y$ ou $\Delta$).`,
            r`Ache a tensão aplicada em **cada impedância**: em $Y$, $V_f = \dfrac{V_L}{\sqrt{3}}$; em $\Delta$, $V_f = V_L$.`,
            r`Calcule a corrente na impedância usando a Lei de Ohm: $I_f = \dfrac{V_f}{|Z_f|}$.`,
            r`Converta para corrente de linha: em $Y$, $I_L = I_f$; em $\Delta$, $I_L = \sqrt{3}\,I_f$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Comparando a mesma carga em Y e em Δ",
          open: true,
          statement: r`Três resistores idênticos de $R=10\ \Omega$ são ligados a uma rede trifásica de $V_L=380\text{ V}$. Calcule a tensão de fase $V_f$, a corrente de fase $I_f$ e a corrente de linha $I_L$ quando os resistores estão ligados em **Y** e quando estão ligados em **Δ**.`,
          understand: r`Os resistores são os mesmos ($10\ \Omega$), mas a tensão que enxergam muda conforme a ligação — o que muda drasticamente a corrente pedida da rede.`,
          steps: [
            r`**Caso 1 — Ligação em Estrela (Y):** a tensão de fase é $V_f = \dfrac{V_L}{\sqrt{3}} = \dfrac{380}{\sqrt{3}} \approx 219{,}4\text{ V}$. Como $I_L = I_f$, temos: $$I_f = I_L = \frac{V_f}{R} = \frac{219{,}4}{10} \approx 21{,}9\text{ A}.$$`,
            r`**Caso 2 — Ligação em Triângulo (Δ):** cada resistor fica direto entre duas linhas, então $V_f = V_L = 380\text{ V}$. A corrente em cada resistor vale: $$I_f = \frac{380}{10} = 38\text{ A}.$$`,
            r`**Ache $I_L$ em Δ:** multiplicando por $\sqrt{3}$, obtemos $$I_L = \sqrt{3}\,I_f = \sqrt{3}\cdot 38 \approx 65{,}8\text{ A}.$$ Note que $\dfrac{65{,}8}{21{,}9} = 3$ exatamente!`,
          ],
          answer: r`Em Y: $V_f\approx 219{,}4\text{ V}$, $I_f=I_L\approx 21{,}9\text{ A}$. Em Δ: $V_f=380\text{ V}$, $I_f=38\text{ A}$, $I_L\approx 65{,}8\text{ A}$`,
          takeaway: r`Ligando as mesmas três impedâncias em $\Delta$, a corrente de linha fica **3 vezes maior** do que em $Y$ (um fator $\sqrt{3}$ vem da tensão de fase maior e outro $\sqrt{3}$ da relação de correntes).`,
        },
        {
          type: "checkpoint",
          question: r`Uma carga equilibrada ligada em triângulo ($\Delta$) consome $I_L = 34{,}6\text{ A}$ de uma linha de $220\text{ V}$. Quais são a tensão e a corrente em cada impedância de fase?`,
          options: [
            {
              label: r`$V_f = 127\text{ V}$ e $I_f = 34{,}6\text{ A}$`,
              feedback: r`Essas são as relações da ligação **estrela (Y)**! No triângulo, é a tensão que é igual à de linha, e a corrente é dividida por $\sqrt{3}$.`,
            },
            {
              label: r`$V_f = 220\text{ V}$ e $I_f = 20\text{ A}$`,
              correct: true,
              feedback: r`Exato! Em $\Delta$, $V_f = V_L = 220\text{ V}$ e $I_f = \dfrac{I_L}{\sqrt{3}} \approx \dfrac{34{,}6}{1{,}732} = 20\text{ A}$.`,
            },
            {
              label: r`$V_f = 220\text{ V}$ e $I_f = 60\text{ A}$`,
              feedback: r`Cuidado com a direção do $\sqrt{3}$: a corrente de linha é $\sqrt{3}$ vezes a de fase ($I_L=\sqrt{3}I_f$), então a corrente de fase é *menor* que a de linha.`,
            },
          ],
        },
      ],
    },
    {
      id: "potencia",
      title: "Potência trifásica e partida estrela-triângulo",
      blocks: [
        {
          type: "text",
          text: r`Em uma carga trifásica equilibrada, cada uma das três fases consome a mesma potência $V_f I_f \cos\phi$, então a potência total é $3V_f I_f \cos\phi$. Mas na prática, nos catálogos e placas de motores, quase sempre conhecemos os valores **de linha** ($V_L$ e $I_L$). Substituindo as relações de Y ($V_f=V_L/\sqrt{3}$, $I_f=I_L$) ou de $\Delta$ ($V_f=V_L$, $I_f=I_L/\sqrt{3}$), chegamos sempre à mesma expressão com $\sqrt{3}$!`,
        },
        {
          type: "formula",
          title: "Potência em cargas trifásicas equilibradas",
          text: r`$$P = 3V_f I_f \cos\phi = \sqrt{3}\,V_L I_L \cos\phi, \qquad Q = \sqrt{3}\,V_L I_L \sen\phi, \qquad |S| = \sqrt{3}\,V_L I_L$$ Essas fórmulas com $\sqrt{3}\,V_L I_L$ valem **tanto para ligação Y quanto para Δ**. Atenção: $\phi$ é sempre o **ângulo da impedância de fase** (defasagem entre $V_f$ e $I_f$), e $\text{FP}=\cos\phi$.`,
        },
        {
          type: "warning",
          text: r`Nunca misture os fatores! Guarde a regra de ouro: **$3$ usa grandezas de FASE** ($3V_f I_f \cos\phi$), enquanto **$\sqrt{3}$ usa grandezas de LINHA** ($\sqrt{3}\,V_L I_L \cos\phi$). Escrever $3V_L I_L$ ou $\sqrt{3}V_f I_f$ é um dos erros mais comuns de prova.`,
        },
        {
          type: "intuition",
          title: "Por que a partida estrela-triângulo (Y-Δ) reduz a corrente?",
          text: r`A mesma carga ligada em $\Delta$ consome **três vezes mais potência** (e puxa **três vezes mais corrente da linha**) do que quando ligada em $Y$, pois recebe tensão $\sqrt{3}$ vezes maior ($(\sqrt{3})^2=3$). Motores de indução grandes costumam puxar de 6 a 8 vezes a corrente nominal ao partir. Na **chave estrela-triângulo**, fechamos o motor em $Y$ durante os primeiros segundos para derrubar a corrente de partida a $\frac{1}{3}$ do valor em $\Delta$ e, quando ele embala, comutamos para $\Delta$ para ter o conjugado nominal.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Potências de um motor trifásico",
          open: true,
          statement: r`Um motor trifásico equilibrado ligado a uma rede de $V_L=380\text{ V}$ solicita corrente de linha $I_L=20\text{ A}$ com fator de potência $\text{FP}=0{,}8$ atrasado. Calcule a potência aparente $|S|$, a potência ativa $P$ e a potência reativa $Q$.`,
          understand: r`Não importa se os enrolamentos internos do motor estão em Y ou em $\Delta$: como temos $V_L$, $I_L$ e $\cos\phi$, aplicamos direto as fórmulas com $\sqrt{3}$.`,
          steps: [
            r`**Calcule a potência aparente $|S|$:** $$|S| = \sqrt{3}\,V_L I_L = 1{,}732\cdot 380\cdot 20 \approx 13\,164\text{ VA} \approx 13{,}2\text{ kVA}.$$`,
            r`**Calcule a potência ativa $P$:** multiplicando pelo fator de potência $\cos\phi = 0{,}8$, $$P = |S|\cos\phi \approx 13\,164\cdot 0{,}8 \approx 10\,531\text{ W} \approx 10{,}5\text{ kW}.$$`,
            r`**Calcule a potência reativa $Q$:** como $\cos\phi = 0{,}8$ (e a carga é indutiva), $\sen\phi = \sqrt{1-0{,}8^2} = 0{,}6$. Logo, $$Q = |S|\sen\phi \approx 13\,164\cdot 0{,}6 \approx 7\,898\text{ var} \approx 7{,}9\text{ kvar}.$$`,
          ],
          answer: r`$|S|\approx 13{,}2\text{ kVA}$, $P\approx 10{,}5\text{ kW}$ e $Q\approx 7{,}9\text{ kvar}$`,
          takeaway: r`Com $V_L$ e $I_L$ em mãos, você calcula $P$, $Q$ e $|S|$ sem precisar descobrir se a carga está em Y ou em $\Delta$.`,
        },
        {
          type: "checkpoint",
          question: r`Um aquecedor trifásico puramente resistivo consome $12\text{ kW}$ ligado em triângulo ($\Delta$). Se religarmos os mesmos resistores em estrela ($Y$) na mesma rede, quanto ele passará a consumir?`,
          options: [
            {
              label: r`$4\text{ kW}$`,
              correct: true,
              feedback: r`Isso! Em $Y$, a tensão em cada resistor cai por $\sqrt{3}$, então a potência $\propto V_f^2$ cai para $\dfrac{1}{3}$ do valor em $\Delta$: $12/3 = 4\text{ kW}$.`,
            },
            {
              label: r`$6{,}93\text{ kW}$ (dividido por $\sqrt{3}$)`,
              feedback: r`A tensão cai por $\sqrt{3}$, mas potência varia com o **quadrado** da tensão ($P=V_f^2/R$), então cai por $(\sqrt{3})^2 = 3$.`,
            },
            {
              label: r`$36\text{ kW}$`,
              feedback: r`Triplicar aconteceria se você passasse de $Y$ para $\Delta$, não de $\Delta$ para $Y$.`,
            },
          ],
        },
      ],
    },
    {
      id: "medicao",
      title: "Medição pelos dois wattímetros e sequência de fases",
      blocks: [
        {
          type: "text",
          text: r`Muitas vezes você precisa medir a potência total de um motor ou carga trifásica que só tem **três fios** acessíveis (sem neutro). Pelo teorema de Blondel, num sistema com $N$ condutores bastam $N-1$ wattímetros para medir toda a potência. Para 3 fios, usamos o **método dos dois wattímetros** (ligando as bobinas de corrente em duas fases, digamos $A$ e $C$, e suas bobinas de tensão referenciadas à terceira fase $B$).`,
        },
        {
          type: "formula",
          title: "Método dos dois wattímetros (sistema equilibrado a 3 fios)",
          text: r`$$P = W_1 + W_2, \qquad |Q| = \sqrt{3}\,|W_2 - W_1|, \qquad \tg\phi = \frac{\sqrt{3}\,(W_2 - W_1)}{W_1 + W_2}$$ A soma dá sempre a potência ativa total $P$ (mesmo em cargas desequilibradas!), e a diferença revela a potência reativa $Q$ (em cargas equilibradas).`,
        },
        {
          type: "list",
          items: [
            r`**$\text{FP} = 1$ ($\phi=0^\circ$):** os dois wattímetros leem o mesmo valor ($W_1 = W_2$).`,
            r`**$\text{FP} = 0{,}5$ ($\phi=60^\circ$):** um dos wattímetros marca exatamente **zero**, e o outro lê toda a potência $P$.`,
            r`**$\text{FP} < 0{,}5$ ($\phi>60^\circ$):** um dos wattímetros passa a dar leitura **negativa** — é preciso respeitar o sinal na soma $W_1+W_2$.`,
          ],
        },
        {
          type: "text",
          text: r`Outro conceito essencial em instalações e motores é a **sequência de fases**: a ordem temporal em que as três fases atingem seus picos positivos ($A\to B\to C$ é a sequência positiva/direta; $A\to C\to B$ é a negativa/inversa). A sequência de fases define o sentido de giro do campo magnético girante nos estatores trifásicos: **trocar quaisquer duas fases** de lugar inverte o sentido de rotação de um motor de indução.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Lendo P, Q e FP com dois wattímetros",
          open: true,
          statement: r`Em um ensaio a três fios de uma carga trifásica equilibrada, os dois wattímetros indicam $W_1=4\text{ kW}$ e $W_2=2\text{ kW}$. Determine $P$, $|Q|$, $|S|$ e o fator de potência da carga.`,
          understand: r`Com as duas leituras, tiramos $P$ pela soma e $|Q|$ pela diferença multiplicada por $\sqrt{3}$. Depois fechamos o triângulo de potências para achar $|S|$ e $\text{FP}=P/|S|$.`,
          steps: [
            r`**Calcule $P$:** $P = W_1 + W_2 = 4 + 2 = 6\text{ kW}$.`,
            r`**Calcule $|Q|$:** $|Q| = \sqrt{3}\,|W_2 - W_1| = \sqrt{3}\,|2 - 4| = 2\sqrt{3} \approx 3{,}46\text{ kvar}$.`,
            r`**Calcule $|S|$ e o fator de potência:** $$|S| = \sqrt{P^2 + Q^2} = \sqrt{6^2 + (2\sqrt{3})^2} = \sqrt{36 + 12} = \sqrt{48} \approx 6{,}93\text{ kVA}.$$ Logo, $$\text{FP} = \frac{P}{|S|} = \frac{6}{\sqrt{48}} = \frac{\sqrt{3}}{2} \approx 0{,}866.$$`,
          ],
          answer: r`$P = 6\text{ kW}$, $|Q| \approx 3{,}46\text{ kvar}$, $|S| \approx 6{,}93\text{ kVA}$ e $\text{FP} \approx 0{,}866$`,
          takeaway: r`Se os dois wattímetros dão leituras diferentes, existe potência reativa ($Q\ne 0$); quanto maior a diferença entre $W_1$ e $W_2$, menor é o fator de potência.`,
        },
        {
          type: "checkpoint",
          question: r`Num sistema equilibrado medido por dois wattímetros, um deles marca $5\text{ kW}$ e o outro marca $-1\text{ kW}$. Quanto vale a potência ativa total $P$?`,
          options: [
            {
              label: r`$4\text{ kW}$ (e o fator de potência é menor que $0{,}5$)`,
              correct: true,
              feedback: r`Perfeito! Fazemos a soma algébrica $P = 5 + (-1) = 4\text{ kW}$, e uma leitura negativa num sistema equilibrado sempre indica $\phi > 60^\circ$, ou seja, $\text{FP} < 0{,}5$.`,
            },
            {
              label: r`$6\text{ kW}$ (devemos somar os módulos)`,
              feedback: r`Não! Um wattímetro marca negativo porque a defasagem passou de $60^\circ$ ($\cos(30^\circ+\phi) < 0$). É preciso somar com o sinal: $5 + (-1) = 4\text{ kW}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Tensão de linha em estrela com $127$ V de fase.`, r`$\sqrt3V_f$.`, [r`$127\cdot1{,}732$.`], r`$\approx220$ V`),
      ex(r`Relação de correntes em triângulo.`, r`Linha e fase.`, [r`$I_L=\sqrt3I_f$.`], r`$I_L=\sqrt3\,I_f$`),
      ex(r`Potência ativa trifásica equilibrada.`, r`Grandezas de linha.`, [r`$\sqrt3V_LI_L\cos\phi$.`], r`$P=\sqrt3\,V_LI_L\cos\phi$`),
      ex(r`Corrente no neutro com carga equilibrada.`, r`Soma de três fasores defasados de $120^\circ$.`, [r`Zero.`], r`Zero`),
      ex(r`Defasagem entre as fases.`, r`Três partes de $360^\circ$.`, [r`$120^\circ$.`], r`$120^\circ$`),
    ],
    [
      ex(r`Motor em $380$ V, $10$ A, FP $0{,}85$. Potência?`, r`$\sqrt3V_LI_L\cos\phi$.`, [r`$1{,}732\cdot380\cdot10\cdot0{,}85$.`], r`$\approx5{,}6$ kW`),
      ex(r`Carga Y com $10$ Ω resistivos por fase em $380$ V. Corrente e potência?`, r`$V_f=\frac{380}{\sqrt3}\approx219$ V.`, [r`$I=21{,}9$ A; $P=3\cdot\frac{219^2}{10}$.`], r`$21{,}9$ A e $\approx14{,}4$ kW`),
      ex(r`A mesma carga ligada em Δ. Correntes e potência?`, r`$V_f=380$ V.`, [r`$I_f=38$ A; $I_L=65{,}8$ A; $P=3\cdot\frac{380^2}{10}$.`], r`$I_L\approx65{,}8$ A e $P\approx43{,}3$ kW`),
      ex(r`Triângulo de $30$ Ω por fase. Estrela equivalente?`, r`$\frac{Z_\Delta}{3}$.`, [r`$10$.`], r`$10$ Ω por fase`),
      ex(r`Corrente de linha de uma carga de $15$ kVA em $220$ V trifásico.`, r`$\frac{S}{\sqrt3V_L}$.`, [r`$\frac{15\,000}{381}$.`], r`$\approx39{,}4$ A`),
    ],
    [
      ex(r`Dois wattímetros leem $4$ kW e $2$ kW. $P$ e $|Q|$?`, r`$W_1+W_2$ e $\sqrt3(W_2-W_1)$.`, [r`$6$ kW; $\sqrt3\cdot2$.`], r`$P=6$ kW, $|Q|\approx3{,}46$ kvar`),
      ex(r`Carga Y de $6+j8$ Ω por fase em $380$ V. Potência ativa?`, r`$|Z|=10$, $I=21{,}9$ A.`, [r`$3\cdot21{,}9^2\cdot6$.`], r`$\approx8{,}6$ kW`),
      ex(r`Por que a mesma impedância em Δ consome $3$ vezes mais que em Y?`, r`Tensão na fase.`, [r`Recebe $\sqrt3$ vezes a tensão: potência $(\sqrt3)^2=3$ vezes.`], r`Tensão de fase $\sqrt3$ maior`),
      ex(r`Como inverter o sentido de um motor trifásico?`, r`Sequência.`, [r`Trocando duas fases.`], r`Trocando duas fases`),
      ex(r`O que acontece com o neutro numa carga desequilibrada?`, r`Soma não nula.`, [r`Passa corrente pelo neutro; sem ele, as tensões de fase se desequilibram.`], r`Passa corrente no neutro`),
    ],
    [
      ex(r`Carga Δ com corrente de linha $34{,}6$ A. Corrente de fase?`, r`$\frac{I_L}{\sqrt3}$.`, [r`$\frac{34{,}6}{1{,}732}$.`], r`$20$ A`),
      ex(r`Motor de $380$ V, $20$ A, FP $0{,}8$. Potência reativa?`, r`$\sqrt3V_LI_L\sin\phi$.`, [r`$1{,}732\cdot380\cdot20\cdot0{,}6$.`], r`$\approx7{,}9$ kvar`),
      ex(r`Por que a partida estrela-triângulo reduz a corrente de partida?`, r`Fator $3$.`, [r`Em Y, cada enrolamento recebe $\frac{1}{\sqrt3}$ da tensão e a corrente de linha cai a $\frac13$.`], r`A corrente de partida cai a um terço`),
      ex(r`Por que o trifásico economiza condutor?`, r`Retorno.`, [r`As correntes se anulam no neutro, que pode ser fino ou dispensado; três fios levam o triplo da potência de um monofásico.`], r`Os retornos se cancelam`),
      ex(r`Uma fase de um motor queima (falta de fase). Consequência?`, r`Duas fases.`, [r`O motor passa a operar como monofásico, com corrente alta e aquecimento; pode não partir.`], r`Sobrecorrente e aquecimento`),
    ],
  ],
  moreTopics: [],
};

export const circuitosMagneticos: Lesson = {
  slug: "circuitos-magneticos",
  title: "Circuitos Magnéticos",
  summary: "Campo magnético, lei de Ampère, relutância, entreferros, indutância, lei de Faraday e perdas no núcleo.",
  goals: [
    "Relacionar H, B, fluxo e força magnetomotriz",
    "Resolver circuitos magnéticos com relutâncias e entreferro",
    "Calcular indutância e tensões induzidas",
    "Entender saturação, histerese e correntes parasitas",
  ],
  sections: [
    {
      id: "grandezas",
      title: "Grandezas magnéticas e lei de Ampère",
      blocks: [
        {
          type: "text",
          text: r`Transformadores, indutores, relés e motores funcionam todos pelo mesmo princípio: usar uma corrente elétrica para criar e guiar um **fluxo magnético** através de um núcleo ferromagnético (e, muitas vezes, de uma pequena folga de ar). Para analisar esses dispositivos sem precisar resolver equações vetoriais em 3D, começamos conectando quatro grandezas fundamentais.`,
        },
        {
          type: "formula",
          title: "Lei de Ampère e grandezas magnéticas",
          text: r`$$\oint H\,dl = N I = \mathcal{F}, \qquad B = \mu H = \mu_r\mu_0 H, \qquad \Phi = B A$$`,
        },
        {
          type: "list",
          items: [
            r`**Força magnetomotriz ($\mathcal{F}=NI$, em $\text{A}\cdot\text{espira}$):** o "empurrão" magnético gerado por uma bobina de $N$ espiras percorrida pela corrente $I$.`,
            r`**Intensidade de campo magnético ($H$, em $\text{A/m}$):** a força magnetomotriz por metro de caminho ($H = NI/l$ em um trecho uniforme). Depende só da corrente e da geometria, não do material.`,
            r`**Densidade de fluxo magnético ($B$, em tesla, $\text{T}$):** o quão concentrado o campo magnético realmente fica dentro do material.`,
            r`**Permeabilidade ($\mu = \mu_r\mu_0$, com $\mu_0 = 4\pi\times 10^{-7}\text{ H/m}$):** mede o quanto o material "facilita" a passagem do fluxo. O ar e o vácuo têm $\mu_r = 1$; aços elétricos têm $\mu_r$ entre $1\,000$ e $5\,000$.`,
            r`**Fluxo magnético ($\Phi = BA$, em weber, $\text{Wb}$):** a quantidade total de linhas de campo que atravessa uma seção reta de área $A$ (em $\text{m}^2$).`,
          ],
        },
        {
          type: "intuition",
          title: "H é o esforço; B é o resultado",
          text: r`Pense em $H$ como o esforço que a bobina faz, e em $B=\mu H$ como a resposta do material. Aplicando o mesmo $H$ (mesma bobina e mesma corrente), um núcleo de ferro com $\mu_r = 2000$ produz uma densidade de fluxo $B$ **duas mil vezes maior** do que o ar!`,
        },
        {
          type: "checkpoint",
          question: r`Se mantivermos exatamente a mesma bobina, a mesma corrente $I$ e o mesmo comprimento médio $l$, mas trocarmos um núcleo de ar ($\mu_r=1$) por um de ferro ($\mu_r=2000$), o que acontece com $H$ e com $B$?`,
          options: [
            {
              label: r`$H$ permanece praticamente o mesmo, enquanto $B$ fica $2000$ vezes maior`,
              correct: true,
              feedback: r`Correto! Pela Lei de Ampère ($Hl = NI$), $H$ depende apenas da corrente, das espiras e do comprimento. Já $B=\mu_r\mu_0 H$ multiplica esse $H$ pela permeabilidade do ferro.`,
            },
            {
              label: r`Tanto $H$ quanto $B$ ficam $2000$ vezes maiores`,
              feedback: r`Cuidado: $H$ é determinado pela fonte ($NI/l$), não pelo material. É o material que responde ampliando $B = \mu H$.`,
            },
          ],
        },
      ],
    },
    {
      id: "circuito",
      title: "Circuito magnético, relutância, entreferro e indutância",
      blocks: [
        {
          type: "text",
          text: r`Como o ferro tem permeabilidade milhares de vezes maior que a do ar ao redor, quase todo o fluxo magnético fica confinado dentro do núcleo — igual à corrente elétrica dentro de um fio de cobre. Isso nos permite transformar um problema de magnetismo em um **circuito magnético** resolvido pela mesma lógica da Lei de Ohm.`,
        },
        {
          type: "formula",
          title: "Analogia com a Lei de Ohm (Lei de Hopkinson)",
          text: r`$$\Phi = \frac{\mathcal{F}}{\mathcal{R}} = \frac{NI}{\mathcal{R}}, \qquad \mathcal{R} = \frac{l}{\mu A} = \frac{l}{\mu_r\mu_0 A}$$ A grandeza $\mathcal{R}$ (em $\text{A}\cdot\text{espira/Wb}$, ou simplesmente $\text{A/Wb}$) é a **relutância** magnética: a "resistência" que um trecho de comprimento $l$ e área $A$ oferece ao fluxo.`,
        },
        {
          type: "compare",
          title: "Circuito Elétrico vs. Circuito Magnético",
          left: {
            label: "Circuito Elétrico",
            tone: "neutral",
            items: [
              r`Tensão $V$ (V) empurra a corrente.`,
              r`Corrente elétrica $I$ (A).`,
              r`Resistência $R = \dfrac{l}{\sigma A}$ ($\Omega$).`,
              r`Trechos em série somam: $R_{\text{eq}} = R_1 + R_2$.`,
            ],
          },
          right: {
            label: "Circuito Magnético",
            tone: "neutral",
            items: [
              r`Força magnetomotriz $\mathcal{F} = NI$ ($\text{A}\cdot\text{esp}$) empurra o fluxo.`,
              r`Fluxo magnético $\Phi$ (Wb).`,
              r`Relutância $\mathcal{R} = \dfrac{l}{\mu A}$ ($\text{A/Wb}$).`,
              r`Trechos em série somam: $\mathcal{R}_{\text{eq}} = \mathcal{R}_{\text{núcleo}} + \mathcal{R}_{\text{entreferro}}$.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Atenção máxima às unidades!** Nos enunciados, a área $A$ quase sempre vem em $\text{cm}^2$ e o entreferro em $\text{mm}$. Sempre converta para o SI antes de jogar na fórmula: $1\text{ cm}^2 = 10^{-4}\text{ m}^2$ e $1\text{ mm} = 10^{-3}\text{ m}$.`,
        },
        {
          type: "intuition",
          title: "Por que um entreferro de 1 mm domina o circuito inteiro?",
          text: r`Um **entreferro** é uma pequena fenda de ar cortada no núcleo (como a folga necessária para o rotor de um motor girar). Mesmo tendo só $1\text{ mm}$ de espessura, o ar tem $\mu_r=1$, enquanto o ferro tem $\mu_r\approx 2000$. Como $\mathcal{R}\propto 1/\mu_r$, **$1\text{ mm}$ de ar oferece a mesma relutância que $2\text{ metros}$ de ferro!** Por isso, a maior parte da força magnetomotriz $NI$ e da energia magnética ($\frac{B^2}{2\mu}$) fica concentrada no entreferro — e é de propósito que colocamos entreferros em indutores de filtro para evitar que eles saturem.`,
        },
        {
          type: "formula",
          title: "Indutância e saturação do núcleo",
          text: r`$$L = \frac{N\Phi}{I} = \frac{N^2}{\mathcal{R}}$$ A indutância $L$ (em henrys, $\text{H}$) cresce com o quadrado do número de espiras. Porém, o ferro **satura**: acima de $B\approx 1{,}5\text{ T}$, quase todos os domínios magnéticos já estão alinhados, então mais corrente quase não aumenta $B$. Na saturação, $\mu_r$ despenca, $\mathcal{R}$ sobe e **a indutância $L$ cai**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Núcleo com entreferro",
          open: true,
          statement: r`Um núcleo de ferro com $l_n=0{,}4\text{ m}$, seção reta $A=4\text{ cm}^2$ e $\mu_r=2000$ possui um entreferro de $l_g=1\text{ mm}$ e uma bobina de $N=200$ espiras. Desprezando o espraiamento no ar, calcule a relutância total e a corrente $I$ necessária para produzir $B=1{,}0\text{ T}$ no núcleo.`,
          understand: r`Temos dois trechos em série (o ferro e o entreferro de ar). Vamos converter tudo para metros e $\text{m}^2$, somar as duas relutâncias e depois usar $\mathcal{F} = \Phi\,\mathcal{R}_{\text{total}}$ para achar $I$.`,
          steps: [
            r`**Converta as unidades:** $A = 4\text{ cm}^2 = 4\times 10^{-4}\text{ m}^2$ e $l_g = 1\text{ mm} = 10^{-3}\text{ m}$.`,
            r`**Calcule a relutância do ferro ($\mathcal{R}_n$):** $$\mathcal{R}_n = \frac{l_n}{\mu_r\mu_0 A} = \frac{0{,}4}{2000\cdot 4\pi\times 10^{-7}\cdot 4\times 10^{-4}} \approx 3{,}98\times 10^5\text{ A/Wb}.$$`,
            r`**Calcule a relutância do entreferro ($\mathcal{R}_g$, $\mu_r=1$):** $$\mathcal{R}_g = \frac{l_g}{\mu_0 A} = \frac{10^{-3}}{4\pi\times 10^{-7}\cdot 4\times 10^{-4}} \approx 1{,}99\times 10^6\text{ A/Wb}.$$ Veja que $1\text{ mm}$ de ar tem relutância $5$ vezes maior que todo o núcleo de $40\text{ cm}$!`,
            r`**Some em série e ache o fluxo desejado:** $$\mathcal{R}_{\text{total}} = 3{,}98\times 10^5 + 1{,}99\times 10^6 \approx 2{,}39\times 10^6\text{ A/Wb},$$ $$\Phi = B A = 1{,}0\cdot 4\times 10^{-4} = 4\times 10^{-4}\text{ Wb}.$$`,
            r`**Ache a corrente $I$:** $$NI = \Phi\,\mathcal{R}_{\text{total}} \approx 4\times 10^{-4}\cdot 2{,}39\times 10^6 = 956\text{ A}\cdot\text{esp} \implies I = \frac{956}{200} \approx 4{,}78\text{ A}.$$`,
          ],
          answer: r`$\mathcal{R}_{\text{total}}\approx 2{,}39\times 10^6\text{ A/Wb}$ e $I\approx 4{,}78\text{ A}$`,
          pitfalls: [
            r`Esquecer de converter $A$ de $\text{cm}^2$ para $\text{m}^2$ (fator $10^{-4}$).`,
            r`Usar $\mu_r=2000$ na conta do entreferro: no entreferro o material é ar, então $\mu_r = 1$.`,
          ],
          takeaway: r`Em circuitos com entreferro, calcule $\mathcal{R}_n$ e $\mathcal{R}_g$ separados e some-os em série antes de aplicar $\Phi = NI/\mathcal{R}_{\text{total}}$.`,
        },
        {
          type: "checkpoint",
          question: r`Se dobrarmos o número de espiras $N$ de uma bobina mantendo o mesmo núcleo (sem saturar), o que acontece com a indutância $L$?`,
          options: [
            {
              label: r`Dobra ($2L$)`,
              feedback: r`A relação não é linear com $N$: dobrar $N$ dobra o fluxo por ampère, e esse fluxo dobra o enlace em cada uma das $2N$ espiras.`,
            },
            {
              label: r`Quadruplica ($4L$)`,
              correct: true,
              feedback: r`Exato! Como $L = \dfrac{N^2}{\mathcal{R}}$ e a relutância $\mathcal{R}$ só depende do núcleo, dobrar $N$ multiplica $L$ por $2^2 = 4$.`,
            },
          ],
        },
      ],
    },
    {
      id: "faraday",
      title: "Indução eletromagnética, força e perdas no núcleo",
      blocks: [
        {
          type: "text",
          text: r`Até aqui analisamos o fluxo criado por uma corrente. Agora vem o outro lado da moeda: quando o fluxo magnético varia no tempo, ele **induz tensão elétrica** nas espiras — e também dentro do próprio metal do núcleo.`,
        },
        {
          type: "formula",
          title: "Lei de Faraday e fórmula da tensão eficaz senoidal",
          text: r`$$e = -N\frac{d\Phi}{dt}, \qquad E_{\text{rms}} = \frac{2\pi}{\sqrt{2}}\,f\,N\,\Phi_{\text{máx}} \approx 4{,}44\,f\,N\,\Phi_{\text{máx}}$$ O sinal negativo (Lei de Lenz) diz que a tensão induzida tende a se opor à variação do fluxo. Quando o fluxo é senoidal, $\Phi(t)=\Phi_{\text{máx}}\sen(2\pi f t)$, a derivada dá pico $2\pi f N\Phi_{\text{máx}}$, que dividido por $\sqrt{2}$ gera a famosa constante **$4{,}44$** das máquinas elétricas.`,
        },
        {
          type: "intuition",
          title: "O que a fórmula 4,44 ensina sobre a prática?",
          text: r`Isolando o fluxo, temos $\Phi_{\text{máx}} \propto \dfrac{V}{f}$. Ou seja, em um transformador ou motor ligado na tomada, é a **tensão aplicada** dividida pela frequência que fixa o fluxo no núcleo! Se você ligar um equipamento de $60\text{ Hz}$ numa rede de $50\text{ Hz}$ com a mesma tensão, $\dfrac{V}{f}$ sobe $20\%$ e o núcleo pode **saturar** e superaquecer.`,
        },
        {
          type: "compare",
          title: "As duas perdas no núcleo ferromagnético (em CA)",
          left: {
            label: "Perdas por Histerese",
            tone: "neutral",
            items: [
              r`**Causa:** atrito energético para reorientar os domínios magnéticos do ferro a cada ciclo de CA.`,
              r`**Do que depende:** proporcional à **área do laço $B$-$H$**, ao volume e à frequência $f$.`,
              r`**Como reduzir:** usando aço-silício especial com laço $B$-$H$ estreito.`,
            ],
          },
          right: {
            label: "Perdas por Correntes Parasitas (Foucault)",
            tone: "neutral",
            items: [
              r`**Causa:** como o ferro é condutor, o fluxo variável induz correntes circulando dentro do próprio núcleo, aquecendo-o ($RI^2$).`,
              r`**Do que depende:** proporcional a $f^2$, $B_{\text{máx}}^2$ e ao quadrado da espessura da chapa.`,
              r`**Como reduzir:** construindo o núcleo em **chapas finas laminadas** e isoladas entre si com verniz.`,
            ],
          },
        },
        {
          type: "formula",
          title: "Força de atração de um eletroímã",
          text: r`$$F = \frac{B^2 A}{2\mu_0}$$ Essa fórmula dá a força (em newtons, $\text{N}$) por **cada face de entreferro** de área $A$ atravessada por densidade de fluxo $B$. (Se um eletroímã em forma de U puxa uma barra por duas faces, multiplique por $2$.)`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Tensão induzida e força num entreferro",
          open: true,
          statement: r`Uma bobina de $N=200$ espiras opera a $f=60\text{ Hz}$ com fluxo senoidal de pico $\Phi_{\text{máx}}=5\text{ mWb}$. Calcule a tensão eficaz induzida. Em seguida, calcule a força de atração por face de entreferro se a área for $A=10\text{ cm}^2$ com $B=1\text{ T}$.`,
          understand: r`Aplicamos direto a equação da tensão eficaz senoidal ($4{,}44\,f\,N\,\Phi_{\text{máx}}$) e a equação da força magnética, lembrando de converter $\text{mWb}$ para $\text{Wb}$ e $\text{cm}^2$ para $\text{m}^2$.`,
          steps: [
            r`**Calcule $E_{\text{rms}}$:** convertendo $\Phi_{\text{máx}} = 5\text{ mWb} = 0{,}005\text{ Wb}$, $$E_{\text{rms}} = 4{,}44\cdot 60\cdot 200\cdot 0{,}005 = 266{,}4\text{ V}.$$`,
            r`**Calcule a força $F$:** convertendo $A = 10\text{ cm}^2 = 10^{-3}\text{ m}^2$, $$F = \frac{B^2 A}{2\mu_0} = \frac{1^2\cdot 10^{-3}}{2\cdot 4\pi\times 10^{-7}} = \frac{10^{-3}}{8\pi\times 10^{-7}} \approx 398\text{ N}.$$`,
          ],
          answer: r`$E_{\text{rms}} \approx 266\text{ V}$ e $F \approx 398\text{ N}$ ($\approx 40\text{ kgf}$)`,
          takeaway: r`Um campo de $1\text{ T}$ em apenas $10\text{ cm}^2$ já puxa quase $40\text{ kg}$! Mas lembre de conferir no problema quantas faces de entreferro estão puxando a peça.`,
        },
        {
          type: "checkpoint",
          question: r`Por que os núcleos de transformadores e motores CA são montados com pilhas de chapas finas isoladas (laminados) em vez de um bloco maciço de ferro?`,
          options: [
            {
              label: r`Para interromper o caminho das correntes parasitas (Foucault) e reduzir o aquecimento`,
              correct: true,
              feedback: r`Exato! Isolar as chapas entre si corta os laços grandes de corrente induzida no metal, derrubando drasticamente as perdas por correntes parasitas.`,
            },
            {
              label: r`Para eliminar as perdas por histerese`,
              feedback: r`A histerese depende do material magnético (área do laço $B$-$H$), não de laminar o núcleo. A laminação combate as **correntes parasitas**.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`O que é a força magnetomotriz?`, r`Bobina.`, [r`$NI$, em A·espira.`], r`$\mathcal F=NI$`),
      ex(r`Fórmula da relutância.`, r`Como a resistência.`, [r`$\frac{l}{\mu A}$.`], r`$\mathcal R=l/(\mu A)$`),
      ex(r`Valor de $\mu_0$.`, r`Permeabilidade do vácuo.`, [r`$4\pi\times10^{-7}$ H/m.`], r`$4\pi\times10^{-7}$ H/m`),
      ex(r`Enuncie a lei de Faraday.`, r`Variação de fluxo.`, [r`$e=-N\frac{d\Phi}{dt}$.`], r`$e=-N\,d\Phi/dt$`),
      ex(r`Analogia entre circuito magnético e elétrico.`, r`Correspondências.`, [r`fmm $\leftrightarrow$ tensão; fluxo $\leftrightarrow$ corrente; relutância $\leftrightarrow$ resistência.`], r`$\mathcal F\to V$, $\Phi\to I$, $\mathcal R\to R$`),
    ],
    [
      ex(r`Núcleo com $l=0{,}4$ m, $A=4$ cm², $\mu_r=2000$. Relutância?`, r`$\frac{l}{\mu_r\mu_0A}$.`, [r`$\frac{0{,}4}{2000\cdot4\pi\times10^{-7}\cdot4\times10^{-4}}$.`], r`$\approx4\times10^5$ A/Wb`),
      ex(r`Com $200$ espiras e $1$ A nesse núcleo, fluxo e $B$?`, r`$\Phi=\frac{NI}{\mathcal R}$.`, [r`$\frac{200}{3{,}98\times10^5}\approx5\times10^{-4}$ Wb; $B=\frac{\Phi}{A}$.`], r`$\Phi\approx0{,}5$ mWb e $B\approx1{,}26$ T`),
      ex(r`Indutância dessa bobina.`, r`$\frac{N^2}{\mathcal R}$.`, [r`$\frac{40\,000}{3{,}98\times10^5}$.`], r`$\approx0{,}1$ H`),
      ex(r`Relutância de um entreferro de $1$ mm com a mesma área.`, r`$\mu_r=1$.`, [r`$\frac{10^{-3}}{4\pi\times10^{-7}\cdot4\times10^{-4}}$.`], r`$\approx2\times10^6$ A/Wb (cinco vezes o núcleo)`),
      ex(r`Bobina de $100$ espiras com fluxo variando $0{,}01$ Wb em $0{,}1$ s. Tensão?`, r`$N\frac{\Delta\Phi}{\Delta t}$.`, [r`$100\cdot0{,}1$.`], r`$10$ V`),
    ],
    [
      ex(r`O núcleo anterior com o entreferro de $1$ mm. Novo fluxo com $200$ A·espira?`, r`Some as relutâncias: $\approx2{,}39\times10^6$.`, [r`$\frac{200}{2{,}39\times10^6}$.`], r`$\approx8{,}4\times10^{-5}$ Wb ($B\approx0{,}21$ T)`),
      ex(r`Que corrente dá $1$ T nesse núcleo com entreferro ($N=200$)?`, r`$\Phi=BA=4\times10^{-4}$ Wb.`, [r`$\mathcal F=4\times10^{-4}\cdot2{,}39\times10^6\approx956$ A·esp.`], r`$\approx4{,}8$ A`),
      ex(r`Por que núcleos de transformador são laminados?`, r`Correntes parasitas.`, [r`Chapas isoladas cortam os caminhos das correntes induzidas no núcleo.`], r`Reduzir correntes parasitas`),
      ex(r`O que é saturação?`, r`Curva $B$-$H$.`, [r`Região em que $B$ quase não cresce com $H$ porque os domínios já estão alinhados.`], r`$B$ deixa de crescer com $H$`),
      ex(r`De que dependem as perdas por histerese?`, r`Laço.`, [r`Da área do laço $B$-$H$, do volume do núcleo e da frequência.`], r`Área do laço e frequência`),
    ],
    [
      ex(r`$f=60$ Hz, $N=200$, $\Phi_{max}=5$ mWb. Tensão eficaz induzida?`, r`$4{,}44fN\Phi_{max}$.`, [r`$4{,}44\cdot60\cdot200\cdot0{,}005$.`], r`$\approx266$ V`),
      ex(r`Força de um eletroímã com $B=1$ T e $10$ cm² de face.`, r`$\frac{B^2A}{2\mu_0}$.`, [r`$\frac{10^{-3}}{8\pi\times10^{-7}}$.`], r`$\approx400$ N`),
      ex(r`Por que se coloca entreferro em indutores de filtro?`, r`Saturação.`, [r`A relutância do ar torna a indutância quase independente do ferro e evita saturar com corrente contínua.`], r`Indutância estável, sem saturar`),
      ex(r`O que acontece com $L$ quando o núcleo satura?`, r`$\mu$ diminui.`, [r`$\mathcal R$ aumenta e $L=\frac{N^2}{\mathcal R}$ cai.`], r`A indutância cai`),
      ex(r`Onde fica a maior parte da energia magnética num núcleo com entreferro?`, r`Densidade $\frac{B^2}{2\mu}$.`, [r`$\mu$ do ar é muito menor.`], r`No entreferro`),
    ],
  ],
  moreTopics: [],
};

export const transformadores: Lesson = {
  slug: "transformadores",
  title: "Transformadores",
  summary: "Transformador ideal, impedância refletida, circuito equivalente, ensaios, rendimento e regulação.",
  goals: [
    "Usar as relações do transformador ideal",
    "Refletir impedâncias entre primário e secundário",
    "Obter parâmetros pelos ensaios em vazio e em curto",
    "Calcular rendimento e regulação de tensão",
  ],
  sections: [
    {
      id: "ideal",
      title: "Transformador ideal e impedância refletida",
      blocks: [
        {
          type: "text",
          text: r`Por que a energia elétrica viaja das usinas até as cidades em centenas de milhares de volts e só depois é rebaixada para $127\text{ V}$ ou $220\text{ V}$? Porque para transmitir a mesma potência $P=VI$, **aumentar a tensão reduz a corrente** na mesma proporção — e as perdas por aquecimento nos fios ($P_{\text{perda}}=RI^2$) caem com o **quadrado** da corrente! Dobrar a tensão reduz as perdas na linha para $\frac{1}{4}$. Quem faz esse trabalho de elevar e abaixar tensões com altíssima eficiência é o **transformador**.`,
        },
        {
          type: "intuition",
          title: "Como duas bobinas conversam sem encostar uma na outra?",
          text: r`O primário ($N_1$ espiras) e o secundário ($N_2$ espiras) estão enrolados no **mesmo núcleo de ferro**, compartilhando o mesmo fluxo magnético $\Phi(t)$. Pela Lei de Faraday, cada espira enxerga a mesma variação de fluxo ($d\Phi/dt$), então a tensão total de cada lado é simplesmente proporcional ao número de espiras. No modelo **ideal** (sem perdas, núcleo sem saturação e sem dispersão de fluxo), toda a potência que entra no primário sai no secundário ($V_1 I_1 = V_2 I_2$): se a tensão sobe, a corrente desce na mesma razão.`,
        },
        {
          type: "formula",
          title: "Relações do transformador ideal",
          text: r`$$\frac{V_1}{V_2} = \frac{N_1}{N_2} = a, \qquad \frac{I_1}{I_2} = \frac{1}{a} = \frac{N_2}{N_1}, \qquad V_1 I_1 = V_2 I_2$$ O número $a = N_1/N_2$ é a **relação de transformação**. Atenção: o transformador **só funciona em CA**, porque precisa de fluxo *variável* no tempo ($\frac{d\Phi}{dt}\ne 0$) para induzir tensão no secundário.`,
        },
        {
          type: "formula",
          title: "Impedância refletida",
          text: r`$$Z' = a^2 Z_2 = \left(\frac{N_1}{N_2}\right)^2 Z_2$$ Uma carga $Z_2$ ligada ao secundário é "enxergada" pela fonte no primário como $Z' = a^2 Z_2$. Por quê $a^2$ e não $a$? Basta aplicar a Lei de Ohm no primário: $$Z' = \frac{V_1}{I_1} = \frac{a\,V_2}{I_2/a} = a^2\,\frac{V_2}{I_2} = a^2 Z_2.$$ Isso permite **casar impedâncias** (por exemplo, fazer um alto-falante de $8\ \Omega$ parecer $800\ \Omega$ para um amplificador usando $a=10$).`,
        },
        {
          type: "warning",
          text: r`Cuidado com a direção da reflexão! Do **secundário para o primário**, multiplique por $a^2$ ($Z' = a^2 Z_2$). Do **primário para o secundário**, divida por $a^2$ ($Z'' = Z_1/a^2$). Na dúvida, confira pela potência dissipada: $I_1^2 Z' = (I_2/a)^2 (a^2 Z_2) = I_2^2 Z_2$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Correntes e impedância refletida",
          open: true,
          statement: r`Um transformador ideal de $2200/220\text{ V}$ alimenta no secundário uma carga $Z_2 = 4 + j3\ \Omega$ na tensão nominal de $220\text{ V}$. Calcule a relação de transformação $a$, as correntes $|I_2|$ e $|I_1|$, e a impedância $Z'$ refletida para o primário.`,
          understand: r`Podemos achar a corrente no primário de dois jeitos equivalentes: dividindo $I_2$ por $a$, ou refletindo $Z_2$ para $Z'$ e dividindo $V_1$ por $Z'$. Vamos fazer os dois para conferir!`,
          steps: [
            r`**Calcule a relação de transformação $a$:** $$a = \frac{V_1}{V_2} = \frac{2200}{220} = 10.$$`,
            r`**Ache as correntes:** o módulo da impedância é $|Z_2| = \sqrt{4^2+3^2} = 5\ \Omega$. Logo, $$|I_2| = \frac{V_2}{|Z_2|} = \frac{220}{5} = 44\text{ A}, \qquad |I_1| = \frac{|I_2|}{a} = \frac{44}{10} = 4{,}4\text{ A}.$$`,
            r`**Calcule a impedância refletida $Z'$:** $$Z' = a^2 Z_2 = 10^2(4+j3) = 400 + j300\ \Omega.$$ Conferindo: $|Z'| = 500\ \Omega$, e $|I_1| = \dfrac{2200}{500} = 4{,}4\text{ A}$!`,
          ],
          answer: r`$a = 10$, $|I_2| = 44\text{ A}$, $|I_1| = 4{,}4\text{ A}$ e $Z' = 400+j300\ \Omega$`,
          takeaway: r`Refletir impedâncias elimina o transformador do desenho e transforma o circuito em uma malha simples que se resolve diretamente pela Lei de Ohm.`,
        },
        {
          type: "checkpoint",
          question: r`Por que um transformador comum queima ou não transfere energia se for ligado a uma bateria (corrente contínua constante)?`,
          options: [
            {
              label: r`Porque o fluxo constante não induz tensão no secundário ($d\Phi/dt=0$), e sem reatância a corrente no primário fica altíssima`,
              correct: true,
              feedback: r`Exato! Em CC permanente ($\omega=0$), $\frac{d\Phi}{dt}=0$ (sem tensão induzida no secundário nem força contraeletromotriz no primário), restando só a resistência baixa do fio de cobre.`,
            },
            {
              label: r`Porque a bateria tem polaridade fixa e o núcleo satura só com $12\text{ V}$`,
              feedback: r`Mesmo que não saturasse, um fluxo constante nunca induz tensão no secundário pela Lei de Faraday ($e = -N\,d\Phi/dt$).`,
            },
          ],
        },
      ],
    },
    {
      id: "real",
      title: "Transformador real e ensaios em vazio e em curto",
      blocks: [
        {
          type: "text",
          text: r`Num transformador real, os fios têm resistência ($R_1, R_2$), uma pequena parte do fluxo escapa pelo ar sem ligar os dois enrolamentos (**reatância de dispersão** $X_1, X_2$), e o núcleo consome uma pequena corrente de magnetização além de dissipar energia por histerese e correntes parasitas. Refletindo o secundário para o primário, representamos tudo no **circuito equivalente aproximado**: um ramo em paralelo ($R_c$ e $X_m$) representando o núcleo, e uma impedância em série ($R_{\text{eq}}+jX_{\text{eq}}$) representando os enrolamentos.`,
        },
        {
          type: "compare",
          title: "As duas perdas de um transformador real",
          left: {
            label: "Perdas no núcleo (ferro)",
            tone: "neutral",
            items: [
              r`Histerese + correntes parasitas no ferro.`,
              r`Dependem da **tensão** (fluxo no núcleo).`,
              r`São **praticamente constantes** do vazio até a plena carga!`,
            ],
          },
          right: {
            label: "Perdas no cobre (enrolamentos)",
            tone: "neutral",
            items: [
              r`Aquecimento Joule ($R_{\text{eq}} I^2$) nos fios dos enrolamentos.`,
              r`Dependem do **quadrado da corrente** ($I^2$).`,
              r`Se a carga cai à metade ($x=0{,}5$), as perdas no cobre caem para $0{,}5^2 = \frac{1}{4}$!`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Como os ensaios separam esses parâmetros na prática",
          steps: [
            r`**Ensaio em vazio (secundário aberto):** aplica-se a **tensão nominal** no primário (em geral pelo lado de baixa tensão, por segurança). Como $I_2=0$, a corrente no primário é minúscula ($I_0$, só para magnetizar o núcleo), tornando $R_{\text{eq}}I_0^2$ desprezível. Logo, o wattímetro mede **$P_0 \approx P_{\text{núcleo}}$** e o ensaio determina o ramo paralelo ($R_c, X_m$).`,
            r`**Ensaio em curto-circuito (secundário fechado em curto):** aplica-se uma **tensão reduzida** (apenas cerca de $3\%$ a $8\%$ da nominal!) até circular a **corrente nominal**. Como a tensão é baixíssima, o fluxo no núcleo é minúsculo e $P_{\text{núcleo}}$ se torna desprezível. Logo, o wattímetro mede **$P_{\text{cc}} \approx P_{\text{cobre,nom}}$**, e obtemos: $$|Z_{\text{eq}}| = \frac{V_{\text{cc}}}{I_{\text{cc}}}, \qquad R_{\text{eq}} = \frac{P_{\text{cc}}}{I_{\text{cc}}^2}, \qquad X_{\text{eq}} = \sqrt{|Z_{\text{eq}}|^2 - R_{\text{eq}}^2}.$$`,
          ],
        },
        {
          type: "warning",
          text: r`Nunca confunda as condições dos ensaios: **em vazio** usa tensão nominal e mede o **núcleo**; **em curto** usa tensão bem reduzida (para dar corrente nominal) e mede o **cobre** + $Z_{\text{eq}}$. Aplicar tensão nominal em curto queimaria o transformador na hora!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Extraindo parâmetros pelo ensaio em curto",
          open: true,
          statement: r`Um transformador de $10\text{ kVA}$, $2200/220\text{ V}$ é submetido ao ensaio em curto-circuito alimentado pelo lado de alta tensão. Atinge-se a corrente nominal $I_{\text{cc}}=4{,}55\text{ A}$ com $V_{\text{cc}}=110\text{ V}$ e potência medida $P_{\text{cc}}=200\text{ W}$. Determine $R_{\text{eq}}$ e $X_{\text{eq}}$ referidos ao lado de alta tensão.`,
          understand: r`Como as medições foram feitas pelo lado de alta tensão (com o lado de baixa em curto), os valores de $R_{\text{eq}}$, $X_{\text{eq}}$ e $|Z_{\text{eq}}|$ já saem referidos diretamente ao lado de alta.`,
          steps: [
            r`**Calcule $|Z_{\text{eq}}|$:** dividindo a tensão de curto pela corrente de curto, $$|Z_{\text{eq}}| = \frac{V_{\text{cc}}}{I_{\text{cc}}} = \frac{110}{4{,}55} \approx 24{,}2\ \Omega.$$`,
            r`**Calcule $R_{\text{eq}}$:** usando a potência ativa dissipada no cobre, $$R_{\text{eq}} = \frac{P_{\text{cc}}}{I_{\text{cc}}^2} = \frac{200}{4{,}55^2} \approx \frac{200}{20{,}7} \approx 9{,}66\ \Omega.$$`,
            r`**Calcule $X_{\text{eq}}$ por Pitágoras:** $$X_{\text{eq}} = \sqrt{|Z_{\text{eq}}|^2 - R_{\text{eq}}^2} = \sqrt{24{,}2^2 - 9{,}66^2} \approx \sqrt{585{,}6 - 93{,}3} \approx 22{,}2\ \Omega.$$`,
          ],
          answer: r`$R_{\text{eq}} \approx 9{,}66\ \Omega$ e $X_{\text{eq}} \approx 22{,}2\ \Omega$ (referidos ao lado de alta)`,
          takeaway: r`Todos os parâmetros série saem sempre referidos ao lado onde os instrumentos estavam ligados durante o ensaio.`,
        },
        {
          type: "checkpoint",
          question: r`Num ensaio em vazio com tensão nominal, o wattímetro lê $120\text{ W}$. O que representa praticamente toda essa potência?`,
          options: [
            {
              label: r`As perdas no cobre nominais do primário`,
              feedback: r`Em vazio não há carga no secundário, então a corrente no primário é bem pequena e as perdas $RI^2$ no cobre são desprezíveis.`,
            },
            {
              label: r`As perdas no núcleo (histerese e correntes parasitas)`,
              correct: true,
              feedback: r`Perfeito! Com tensão nominal aplicada, o fluxo no núcleo já é o fluxo nominal — e como a corrente é pequena, quase toda a potência lida vai para histerese e Foucault.`,
            },
          ],
        },
      ],
    },
    {
      id: "desempenho",
      title: "Rendimento, regulação de tensão e autotransformador",
      blocks: [
        {
          type: "text",
          text: r`Para comparar transformadores em operação, olhamos para dois indicadores: o **rendimento ($\eta$)**, que mostra quanto da potência de entrada chega à carga sem virar calor, e a **regulação de tensão ($\text{RT}$)**, que mede o quanto a tensão na saída cai quando ligamos a carga.`,
        },
        {
          type: "formula",
          title: "Rendimento e condição de rendimento máximo",
          text: r`$$\eta = \frac{P_{\text{saída}}}{P_{\text{saída}} + P_{\text{núcleo}} + P_{\text{cobre}}} = \frac{x\,S_{\text{nom}}\,\text{FP}}{x\,S_{\text{nom}}\,\text{FP} + P_{\text{núcleo}} + x^2 P_{\text{cobre,nom}}}$$ Aqui, $x = I/I_{\text{nom}}$ é a **fração de carga** (ex.: $x=0{,}5$ a meia carga). O rendimento é máximo quando as perdas variáveis no cobre igualam as perdas fixas no núcleo ($x^2 P_{\text{cobre,nom}} = P_{\text{núcleo}}$): $$x_{\text{máx}} = \sqrt{\frac{P_{\text{núcleo}}}{P_{\text{cobre,nom}}}}.$$`,
        },
        {
          type: "formula",
          title: "Regulação de tensão (RT)",
          text: r`$$\text{RT} = \frac{V_{\text{vazio}} - V_{\text{plena carga}}}{V_{\text{plena carga}}} \approx \frac{I_2\,(R_{\text{eq},2}\cos\phi + X_{\text{eq},2}\sen\phi)}{V_2}$$ Quanto menor o $\text{RT}$, melhor o transformador segura a tensão firme na saída. Para cargas indutivas ($\sen\phi > 0$), a tensão cai sob carga ($\text{RT} > 0$). Já em cargas fortemente capacitivas ($\sen\phi < 0$), a tensão na carga pode ficar até *maior* que em vazio ($\text{RT} < 0$).`,
        },
        {
          type: "text",
          text: r`Por fim, vale conhecer o **autotransformador**: em vez de dois enrolamentos eletricamente separados, ele usa um **único enrolamento contínuo com derivação**. Parte da energia passa por condução direta no cobre, e só parte por acoplamento magnético. Por isso, é mais leve, menor, mais barato e tem rendimento mais alto — mas tem uma limitação crítica: **não oferece isolação elétrica** entre primário e secundário.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Rendimento a plena carga, meia carga e carga ótima",
          open: true,
          statement: r`Um transformador de $10\text{ kVA}$ tem perdas no núcleo $P_{\text{núcleo}}=100\text{ W}$ e perdas nominais no cobre $P_{\text{cobre,nom}}=200\text{ W}$, alimentando uma carga com $\text{FP}=0{,}8$. Calcule o rendimento a plena carga ($x=1$), a meia carga ($x=0{,}5$) e a fração de carga em que o rendimento é máximo.`,
          understand: r`A chave aqui é lembrar que $P_{\text{núcleo}}$ fica constante ($100\text{ W}$), enquanto $P_{\text{cobre}}$ escala com $x^2$ — e a potência de saída escala com $x$.`,
          steps: [
            r`**Plena carga ($x=1$):** $P_{\text{saída}} = 10\,000\cdot 0{,}8 = 8\,000\text{ W}$. Logo, $$\eta = \frac{8000}{8000 + 100 + 200} = \frac{8000}{8300} \approx 0{,}9639 = 96{,}4\%.$$`,
            r`**Meia carga ($x=0{,}5$):** $P_{\text{saída}} = 0{,}5\cdot 8000 = 4\,000\text{ W}$. Já as perdas no cobre caem para $x^2 P_{\text{cobre,nom}} = (0{,}5)^2\cdot 200 = 50\text{ W}$, enquanto $P_{\text{núcleo}} = 100\text{ W}$ não muda: $$\eta = \frac{4000}{4000 + 100 + 50} = \frac{4000}{4150} \approx 0{,}9639 = 96{,}4\%.$$`,
            r`**Fração de carga para rendimento máximo:** $$x_{\text{máx}} = \sqrt{\frac{P_{\text{núcleo}}}{P_{\text{cobre,nom}}}} = \sqrt{\frac{100}{200}} = \frac{1}{\sqrt{2}} \approx 0{,}707\ (70{,}7\%\text{ da carga nominal}).$$`,
          ],
          answer: r`Plena carga: $\approx 96{,}4\%$; meia carga: $\approx 96{,}4\%$; rendimento máximo em $\approx 70{,}7\%$ da carga nominal`,
          pitfalls: [
            r`Dividir $P_{\text{cobre,nom}}$ por $2$ em vez de por $4$ a meia carga: como $P_{\text{cobre}} = R_{\text{eq}} I^2$, meia corrente significa $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$ das perdas!`,
          ],
          takeaway: r`Transformadores de distribuição são projetados justamente para atingir o rendimento máximo entre $50\%$ e $75\%$ da carga nominal, onde operam a maior parte do dia.`,
        },
        {
          type: "checkpoint",
          question: r`Se um transformador tem perdas nominais no cobre de $400\text{ W}$, quanto valerão as perdas no cobre quando ele estiver operando a $50\%$ ($x=0{,}5$) da corrente nominal?`,
          options: [
            {
              label: r`$200\text{ W}$`,
              feedback: r`Cuidado: as perdas no cobre são proporcionais a $I^2$, não a $I$! Metade da corrente dá um quarto da potência dissipada.`,
            },
            {
              label: r`$100\text{ W}$`,
              correct: true,
              feedback: r`Correto! Como $P_{\text{cobre}} = x^2 P_{\text{cobre,nom}}$, a meia carga temos $0{,}5^2 \cdot 400 = 0{,}25 \cdot 400 = 100\text{ W}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Relação de tensões num transformador ideal.`, r`Espiras.`, [r`$\frac{V_1}{V_2}=\frac{N_1}{N_2}$.`], r`$V_1/V_2=N_1/N_2$`),
      ex(r`No ideal, como se relacionam as potências?`, r`Sem perdas.`, [r`Iguais.`], r`$P_1=P_2$`),
      ex(r`Por que o transformador não funciona em CC?`, r`Faraday.`, [r`Fluxo constante não induz tensão.`], r`Precisa de fluxo variável`),
      ex(r`Quais as perdas de um transformador real?`, r`Duas.`, [r`No cobre (enrolamentos) e no núcleo.`], r`Cobre e núcleo`),
      ex(r`O que mede o ensaio em vazio?`, r`Secundário aberto.`, [r`Perdas no núcleo.`], r`Perdas no núcleo`),
    ],
    [
      ex(r`$N_1=1000$, $N_2=50$, $V_1=220$ V. $V_2$?`, r`Razão $20$.`, [r`$\frac{220}{20}$.`], r`$11$ V`),
      ex(r`Nesse transformador, $I_2=10$ A. $I_1$?`, r`$I_1=\frac{I_2}{a}$.`, [r`$\frac{10}{20}$.`], r`$0{,}5$ A`),
      ex(r`Carga de $2$ Ω no secundário com $a=20$. Impedância vista no primário?`, r`$a^2Z$.`, [r`$400\cdot2$.`], r`$800$ Ω`),
      ex(r`Transformador de $10$ kVA, $2200/220$ V. Correntes nominais?`, r`$\frac SV$.`, [r`$\frac{10\,000}{2200}$ e $\frac{10\,000}{220}$.`], r`$\approx4{,}55$ A e $\approx45{,}5$ A`),
      ex(r`Quantas espiras para $220\to12$ V com $0{,}5$ V por espira?`, r`Divida.`, [r`$\frac{220}{0{,}5}$ e $\frac{12}{0{,}5}$.`], r`$440$ e $24$ espiras`),
    ],
    [
      ex(r`$10$ kVA, FP $0{,}8$, plena carga, núcleo $100$ W e cobre $200$ W. Rendimento?`, r`$\frac{8000}{8300}$.`, [r`$0{,}964$.`], r`$\approx96{,}4\%$`),
      ex(r`O mesmo a meia carga.`, r`Cobre cai a $\frac14$.`, [r`$\frac{4000}{4000+100+50}$.`], r`$\approx96{,}4\%$`),
      ex(r`$230$ V em vazio e $220$ V em plena carga. Regulação?`, r`$\frac{230-220}{220}$.`, [r`$0{,}045$.`], r`$\approx4{,}5\%$`),
      ex(r`Casar um alto-falante de $8$ Ω com um amplificador que pede $800$ Ω. Relação de espiras?`, r`$a^2=\frac{800}{8}$.`, [r`$a=10$.`], r`$10:1$`),
      ex(r`O que mede o ensaio em curto-circuito?`, r`Corrente nominal, tensão baixa.`, [r`Perdas no cobre e a impedância série equivalente.`], r`Perdas no cobre e $Z_{eq}$`),
    ],
    [
      ex(r`Ensaio em curto: $200$ W com $45{,}5$ A no lado de baixa. $R_{eq}$ referida a esse lado?`, r`$\frac{P}{I^2}$.`, [r`$\frac{200}{2070}$.`], r`$\approx0{,}097$ Ω`),
      ex(r`Com núcleo de $100$ W e cobre nominal de $200$ W, em que carga o rendimento é máximo?`, r`$\sqrt{100/200}$.`, [r`$\approx0{,}707$.`], r`$\approx71\%$ da carga nominal`),
      ex(r`Dobrando a tensão de transmissão para a mesma potência, as perdas na linha...`, r`$I$ cai à metade.`, [r`$RI^2$: $\frac14$.`], r`Caem a $\frac14$`),
      ex(r`Vantagem e desvantagem do autotransformador.`, r`Um enrolamento.`, [r`Mais barato e compacto; não tem isolação elétrica.`], r`Menor custo, sem isolação`),
      ex(r`Por que o transformador em vazio puxa uma pequena corrente?`, r`Ramo magnetizante.`, [r`Para magnetizar o núcleo e suprir as perdas no núcleo.`], r`Corrente de magnetização`),
    ],
  ],
  moreTopics: [],
};
