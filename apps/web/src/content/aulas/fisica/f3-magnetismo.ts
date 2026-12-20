import { exm, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f3CampoForcaMagnetica: Lesson = {
  slug: "campo-e-forca-magnetica",
  title: "Campo e Força Magnética",
  summary: "Força de Lorentz, movimento circular de cargas, seletor de velocidades, força em fios e torque em espiras.",
  goals: [
    "Aplicar a força magnética sobre cargas e fios",
    "Calcular raio e período de cargas em campo uniforme",
    "Calcular o torque e o momento magnético de uma espira",
  ],
  sections: [
    {
      id: "forca",
      title: "Força magnética: só em carga que se move",
      blocks: [
        {
          type: "text",
          text: r`Quando você coloca uma carga parada perto de um campo elétrico $\vec E$, ela imediatamente acelera. Com o **campo magnético** $\vec B$, a história é completamente diferente: ele **ignora cargas em repouso** e só age sobre cargas que estejam **em movimento** — e mesmo assim, nunca empurra para a frente nem para trás, sempre **de lado**.`,
        },
        {
          type: "intuition",
          title: "Um empurrão sempre perpendicular",
          text: r`Pense na força magnética como a força normal numa pista curva sem atrito: ela empurra a partícula para o lado e muda a direção do movimento, mas não a acelera nem a freia. É por isso que na fórmula aparece um produto vetorial ($\vec v\times\vec B$): o resultado é sempre perpendicular tanto à velocidade quanto ao campo.`,
        },
        {
          type: "formula",
          title: "Força magnética e Força de Lorentz",
          text: r`$$\vec F_B = q\,\vec v\times\vec B, \qquad F_B = |q|\,v\,B\sin\theta, \qquad \vec F = q\left(\vec E + \vec v\times\vec B\right)$$ onde $q$ é a carga (com sinal, em C), $\vec v$ é a velocidade (m/s), $\vec B$ é o campo magnético (em tesla: $1\ \text{T} = 1\ \text{N}/(\text{A}\cdot\text{m})$) e $\theta$ é o ângulo entre $\vec v$ e $\vec B$. Quando há $\vec E$ e $\vec B$ juntos, somamos as duas forças na **Força de Lorentz**.`,
        },
        {
          type: "recipe",
          title: "Como achar direção, sentido e módulo da força magnética sem errar",
          steps: [
            r`**Calcule o módulo:** use $F_B = |q|vB\sin\theta$. Se $\vec v$ e $\vec B$ forem paralelos ($\theta = 0°$ ou $180°$), $\sin\theta = 0$ e a força é **zero**. Se forem perpendiculares ($\theta = 90°$), a força é máxima ($|q|vB$).`,
            r`**Ache o sentido de $\vec v\times\vec B$:** com a **regra da mão direita**, estique os dedos no sentido de $\vec v$ e dobre-os na direção de $\vec B$; seu polegar aponta o sentido de $\vec v\times\vec B$. Com vetores unitários, lembre da roda cíclica: $\hat i\times\hat j=\hat k$, $\hat j\times\hat k=\hat i$, $\hat k\times\hat i=\hat j$ (invertendo a ordem, troca o sinal).`,
            r`**Olhe o sinal de $q$:** se a carga for **positiva** (próton, íon positivo), $\vec F_B$ tem o mesmo sentido do polegar. Se for **negativa** (elétron), **inverta** o sentido encontrado.`,
          ],
        },
        {
          type: "compare",
          title: "Força elétrica vs. Força magnética",
          left: {
            label: "Força elétrica (qE)",
            tone: "neutral",
            items: [
              r`Age sobre cargas **paradas ou em movimento**.`,
              r`Tem a mesma direção de $\vec E$ (ou oposta, se $q<0$).`,
              r`Realiza trabalho e **muda o módulo** da velocidade ($K$ varia).`,
            ],
          },
          right: {
            label: "Força magnética (qv × B)",
            tone: "neutral",
            items: [
              r`Só age se $v \ne 0$ e $\vec v$ não for paralelo a $\vec B$.`,
              r`É **perpendicular** tanto a $\vec v$ quanto a $\vec B$.`,
              r`Realiza **trabalho zero**: só desvia a trajetória, mantendo $|v|$ e $K$ constantes.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Armadilha clássica:** como $\vec F_B \perp \vec v$ em todos os instantes, o trabalho elementar $dW = \vec F_B\cdot\vec v\,dt = 0$. Portanto, um campo magnético **puro** nunca muda a rapidez (módulo da velocidade) nem a energia cinética de uma carga — só curva o caminho.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando a força magnética com vetores",
          open: true,
          statement: r`Um elétron ($q = -1{,}6\times 10^{-19}\ \text{C}$) move-se com velocidade $\vec v = 3\times 10^6\,\hat i\ \text{m/s}$ dentro de um campo magnético uniforme $\vec B = 0{,}2\,\hat j\ \text{T}$. Determine o vetor força magnética $\vec F_B$.`,
          understand: r`Como $\vec v$ e $\vec B$ estão em forma vetorial, o caminho mais direto é calcular $\vec v\times\vec B$ usando os versores $\hat i, \hat j, \hat k$ e depois multiplicar pela carga $q$ com o seu sinal negativo.`,
          steps: [
            r`**Calcule o produto vetorial $\vec v\times\vec B$:** $$\vec v\times\vec B = (3\times 10^6\,\hat i)\times(0{,}2\,\hat j) = (3\times 10^6\cdot 0{,}2)(\hat i\times\hat j) = 6\times 10^5\,\hat k\ \text{T}\cdot\text{m/s}.$$`,
            r`**Multiplique pela carga $q$ (atenção ao sinal!):** $$\vec F_B = q(\vec v\times\vec B) = (-1{,}6\times 10^{-19}\ \text{C})\cdot(6\times 10^5\,\hat k) = -9{,}6\times 10^{-14}\,\hat k\ \text{N}.$$`,
          ],
          answer: r`$\vec F_B = -9{,}6\times 10^{-14}\,\hat k\ \text{N}$`,
          pitfalls: [
            r`Esquecer o sinal negativo do elétron e responder $+9{,}6\times 10^{-14}\,\hat k\ \text{N}$.`,
          ],
          takeaway: r`Calcule $\vec v\times\vec B$ primeiro como se a carga fosse positiva e só no final multiplique pelo sinal de $q$.`,
        },
        {
          type: "checkpoint",
          question: r`Um próton entra numa região de campo magnético uniforme $\vec B$ com velocidade paralela ao campo ($\theta = 0°$). O que acontece com ele?`,
          options: [
            {
              label: r`Desvia em trajetória circular porque a carga é positiva`,
              feedback: r`Para desviar em círculo é preciso ter componente de velocidade perpendicular a $\vec B$. Como $\theta = 0°$, $\sin 0° = 0$ e não há força magnética.`,
            },
            {
              label: r`Segue em linha reta com velocidade constante`,
              correct: true,
              feedback: r`Exato! Como $\vec v \parallel \vec B$, temos $\vec v\times\vec B = \vec 0$. Sem força resultante, a partícula segue em movimento retilíneo uniforme.`,
            },
            {
              label: r`Acelera na direção do campo magnético`,
              feedback: r`Quem acelera cargas ao longo das linhas de campo é o campo **elétrico**, nunca o magnético.`,
            },
          ],
        },
      ],
    },
    {
      id: "circular",
      title: "Carga em campo uniforme: círculos, hélices e seletor",
      blocks: [
        {
          type: "text",
          text: r`Se uma carga entra **perpendicularmente** num campo magnético uniforme ($\theta = 90°$), a força magnética tem módulo constante $|q|vB$ e aponta sempre perpendicular à velocidade. Em cinemática, uma força de módulo fixo sempre perpendicular à trajetória faz exatamente o papel de **força centrípeta**: a carga entra em movimento circular uniforme!`,
        },
        {
          type: "formula",
          title: "Raio, período e frequência ciclotrônica",
          text: r`Igualando $|q|vB = \dfrac{mv^2}{r}$, obtemos: $$r = \frac{mv}{|q|B}, \qquad T = \frac{2\pi r}{v} = \frac{2\pi m}{|q|B}, \qquad \omega_c = \frac{2\pi}{T} = \frac{|q|B}{m}$$ onde $m$ é a massa da partícula e $r$ é o raio da órbita.`,
        },
        {
          type: "intuition",
          title: "Por que o período não depende da velocidade?",
          text: r`Olhe para a fórmula de $T$: o $v$ sumiu! Se a carga entra com o dobro da velocidade, o raio $r$ também dobra ($r \propto v$). Ela tem um caminho duas vezes maior para percorrer, mas viaja duas vezes mais rápido — então o tempo de uma volta completa ($T$) é exatamente o mesmo. É nisso que se baseia o acelerador cíclotron.`,
        },
        {
          type: "text",
          text: r`**E se a carga entrar inclinada?** Basta decompor $\vec v$ em uma parte paralela a $\vec B$ ($v_\parallel = v\cos\theta$) e outra perpendicular ($v_\perp = v\sin\theta$). A parte $v_\parallel$ não sente força nenhuma e avança em linha reta; a parte $v_\perp$ gira em círculo de raio $r = \dfrac{mv_\perp}{|q|B}$. Somando os dois movimentos, a partícula descreve uma **hélice** com passo $p = v_\parallel T$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Órbita circular de um próton",
          open: true,
          statement: r`Um próton ($m = 1{,}67\times 10^{-27}\ \text{kg}$, $q = 1{,}6\times 10^{-19}\ \text{C}$) entra a $v = 10^6\ \text{m/s}$ perpendicularmente a um campo magnético uniforme $B = 0{,}5\ \text{T}$. Calcule o raio $r$ e o período $T$ da órbita.`,
          understand: r`Como $\vec v \perp \vec B$, toda a velocidade contribui para o movimento circular. Basta aplicar diretamente as expressões de $r$ e $T$ mantendo tudo no SI.`,
          steps: [
            r`**Calcule o denominador $|q|B$** (ele aparece nas duas contas): $$|q|B = (1{,}6\times 10^{-19})\cdot 0{,}5 = 0{,}8\times 10^{-19}\ \text{C}\cdot\text{T}.$$`,
            r`**Ache o raio $r = \dfrac{mv}{|q|B}$:** $$r = \frac{(1{,}67\times 10^{-27})\cdot 10^6}{0{,}8\times 10^{-19}} = \frac{1{,}67\times 10^{-21}}{0{,}8\times 10^{-19}} = 2{,}09\times 10^{-2}\ \text{m} \approx 2{,}1\ \text{cm}.$$`,
            r`**Ache o período $T = \dfrac{2\pi m}{|q|B}$:** $$T = \frac{2\pi\cdot (1{,}67\times 10^{-27})}{0{,}8\times 10^{-19}} \approx 1{,}31\times 10^{-7}\ \text{s} \approx 131\ \text{ns}.$$`,
          ],
          answer: r`$r \approx 2{,}1\ \text{cm}$ e $T \approx 131\ \text{ns}$`,
          takeaway: r`Partículas mais pesadas ou mais rápidas fazem círculos maiores ($r = mv/(|q|B)$); é assim que um espectrômetro de massa separa isótopos.`,
        },
        {
          type: "formula",
          title: "Seletor de velocidades (campos E e B cruzados)",
          text: r`$$qE = qvB \implies v = \frac{E}{B}$$ Quando $\vec E$ e $\vec B$ são perpendiculares entre si e à velocidade $\vec v$ de modo que as forças elétrica ($qE$) e magnética ($qvB$) apontem em sentidos opostos, apenas partículas com rapidez exata $v = E/B$ atravessam em linha reta — **independentemente da massa e da carga**.`,
        },
        {
          type: "checkpoint",
          question: r`Dois prótons entram perpendicularmente no mesmo campo uniforme $\vec B$, mas o próton B tem o dobro da velocidade do próton A. Comparado ao próton A, o próton B terá:`,
          options: [
            {
              label: r`Metade do raio e metade do período`,
              feedback: r`O raio é diretamente proporcional à velocidade ($r = mv/(|q|B)$), então velocidade maior gera círculo maior, não menor.`,
            },
            {
              label: r`O dobro do raio e o mesmo período`,
              correct: true,
              feedback: r`Perfeito! Como $r \propto v$, o raio dobra; como $T = 2\pi m/(|q|B)$ não depende de $v$, o período continua idêntico.`,
            },
            {
              label: r`O dobro do raio e o dobro do período`,
              feedback: r`O raio dobra, mas a distância maior ($2\pi r$) é percorrida com o dobro da velocidade, então o tempo da volta ($T$) não muda.`,
            },
          ],
        },
      ],
    },
    {
      id: "fios",
      title: "Fios com corrente e torque em espiras",
      blocks: [
        {
          type: "text",
          text: r`Uma corrente elétrica em um fio nada mais é do que um rio de cargas se movendo juntas. Somando a força magnética de todas as cargas dentro de um trecho reto de fio de comprimento $L$, obtemos a força magnética sobre o fio. E se dobrarmos esse fio em uma **espira fechada** dentro de um campo uniforme, nasce um torque que faz a espira girar — o princípio do motor elétrico.`,
        },
        {
          type: "formula",
          title: "Força em fios e torque em espiras",
          text: r`$$\vec F = i\,\vec L\times\vec B \quad (F = iLB\sin\theta), \qquad \vec\mu = NiA\,\hat n, \qquad \vec\tau = \vec\mu\times\vec B \quad (\tau = \mu B\sin\phi), \qquad U = -\vec\mu\cdot\vec B$$ onde $i$ é a corrente, $\vec L$ aponta no sentido da corrente, $N$ é o número de espiras, $A$ é a área da espira, $\vec\mu$ é o **momento de dipolo magnético** e $\phi$ é o ângulo entre $\vec\mu$ e $\vec B$.`,
        },
        {
          type: "intuition",
          title: "Por que a espira gira, mas não sai do lugar?",
          text: r`Num campo magnético uniforme, lados opostos da espira conduzem corrente em sentidos contrários e sofrem forças iguais e opostas: a força resultante é zero ($\vec F_{\text{res}} = \vec 0$). Porém, essas forças não estão na mesma linha de ação e formam um **binário**, girando a espira até que seu vetor normal $\hat n$ (e $\vec\mu$) se alinhe com $\vec B$, onde a energia potencial $U = -\vec\mu\cdot\vec B$ é mínima.`,
        },
        {
          type: "warning",
          text: r`**Atenção ao ângulo do torque:** o sentido de $\hat n$ (e de $\vec\mu$) vem da mão direita: curve os dedos no sentido da corrente e o polegar aponta $\hat n$. O torque é **máximo** quando $\vec\mu \perp \vec B$ ($\phi = 90°$, isto é, quando o plano da espira está **paralelo** ao campo) e **zero** quando $\vec\mu \parallel \vec B$ ($\phi = 0°$, plano da espira perpendicular ao campo).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Momento magnético e torque numa bobina",
          open: true,
          statement: r`Uma bobina plana de $N = 50$ espiras e área $A = 4\ \text{cm}^2$ conduz $i = 2\ \text{A}$ num campo uniforme $B = 0{,}3\ \text{T}$. Sabendo que a normal da bobina forma $\phi = 30°$ com $\vec B$, calcule o momento magnético $\mu$ e o módulo do torque $\tau$.`,
          understand: r`Primeiro convertemos a área de $\text{cm}^2$ para $\text{m}^2$ ($1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$). Depois calculamos $\mu = NiA$ e aplicamos $\tau = \mu B\sin\phi$.`,
          steps: [
            r`**Converta a área para o SI:** $$A = 4\ \text{cm}^2 = 4\times 10^{-4}\ \text{m}^2.$$`,
            r`**Calcule o momento magnético $\mu = NiA$:** $$\mu = 50\cdot 2\cdot (4\times 10^{-4}) = 4\times 10^{-2}\ \text{A}\cdot\text{m}^2.$$`,
            r`**Calcule o torque $\tau = \mu B\sin\phi$** usando $\phi = 30°$ ($\sin 30° = 0{,}5$): $$\tau = (4\times 10^{-2})\cdot 0{,}3\cdot 0{,}5 = 6\times 10^{-3}\ \text{N}\cdot\text{m}.$$`,
          ],
          answer: r`$\mu = 0{,}04\ \text{A}\cdot\text{m}^2$ e $\tau = 6\times 10^{-3}\ \text{N}\cdot\text{m}$`,
          pitfalls: [
            r`Esquecer de converter $\text{cm}^2$ para $\text{m}^2$ (dividir por $100^2 = 10^4$, não por $100$).`,
            r`Trocar $\sin\phi$ por $\cos\phi$: se o enunciado der o ângulo com a normal, use $\sin\phi$; se der com o plano da espira, $\phi$ é o complemento.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Carga de $2\,\mu$C a $500$ m/s perpendicular a $B=0{,}4$ T. Força?`, r`$qvB$.`, [r`Perpendicular: $\sin90°=1$.`, r`$2\times10^{-6}\cdot500\cdot0{,}4$.`], r`$4\times10^{-4}$ N`, {
        takeaway: r`$F=|q|vB\sin\theta$.`,
      }),
      exm(r`Carga se movendo paralela a $\vec B$. Força?`, r`$\sin0°$.`, [r`$\theta=0°$: $\sin0°=0$.`, r`Zero.`], r`Zero`, {
        takeaway: r`Ao longo das linhas de campo, nenhuma força magnética.`,
      }),
      exm(r`Fio de $0{,}5$ m com $2$ A perpendicular a $B=0{,}3$ T. Força?`, r`$iLB$.`, [r`$F=2\cdot0{,}5\cdot0{,}3$.`, r`$0{,}3$.`], r`$0{,}3$ N`, {
        takeaway: r`Força em fio: $iLB\sin\theta$.`,
      }),
      exm(r`A força magnética realiza trabalho sobre a carga?`, r`Perpendicular à velocidade.`, [r`Trabalho $=\vec F\cdot\vec v\,dt$, e $\vec F\perp\vec v$ sempre.`, r`Não.`], r`Não`, {
        takeaway: r`Campo magnético muda a direção, nunca a rapidez.`,
      }),
      exm(r`Espira de $0{,}01$ m² com $2$ A. Momento magnético?`, r`$iA$.`, [r`$\mu=iA=2\cdot0{,}01$.`, r`$0{,}02$.`], r`$0{,}02$ A·m²`, {
        takeaway: r`$\mu=NiA$.`,
      }),
    ],
    [
      exm(r`$\vec v=2\times10^5\hat i$ m/s, $\vec B=0{,}1\hat j$ T, elétron. Força?`, r`$q\vec v\times\vec B$ com $q<0$.`, [r`$\vec v\times\vec B=2\times10^4(\hat i\times\hat j)$.`, r`$\hat i\times\hat j=\hat k$; $-1{,}6\times10^{-19}\cdot2\times10^4$.`], r`$-3{,}2\times10^{-15}\hat k$ N`, {
        pitfalls: [r`Esquecer que a carga do elétron é negativa e responder $+\hat k$.`],
        takeaway: r`Carga negativa: inverta o resultado do produto vetorial.`,
      }),
      exm(r`Período de um elétron em $B=0{,}01$ T.`, r`$\frac{2\pi m}{eB}$.`, [r`$eB=1{,}6\times10^{-19}\cdot0{,}01=1{,}6\times10^{-21}$.`, r`$\frac{2\pi\cdot9{,}11\times10^{-31}}{1{,}6\times10^{-21}}$.`], r`$\approx3{,}6$ ns`, {
        takeaway: r`O período não depende da velocidade.`,
      }),
      exm(r`Seletor de velocidades com $E=10^4$ V/m e $B=0{,}02$ T. Que velocidade passa reto?`, r`$qE=qvB$.`, [r`As forças elétrica e magnética se cancelam: $v=E/B$.`, r`$\frac{10^4}{0{,}02}$.`], r`$5\times10^5$ m/s`, {
        takeaway: r`Seletor: $v=E/B$, para qualquer carga e massa.`,
      }),
      exm(r`Bobina de $100$ espiras de $2$ cm² com $0{,}5$ A em $B=0{,}2$ T. Torque máximo?`, r`$NiAB$.`, [r`$2$ cm² $=2\times10^{-4}$ m². Máximo com $\sin90°$.`, r`$100\cdot0{,}5\cdot2\times10^{-4}\cdot0{,}2$.`], r`$2\times10^{-3}$ N·m`, {
        takeaway: r`$\tau=NiAB\sin\theta$.`,
      }),
      exm(r`Fio horizontal de $50$ g e $1$ m flutua num campo horizontal de $0{,}5$ T. Corrente ($g=10$)?`, r`$iLB=mg$.`, [r`Força magnética para cima igual ao peso: $i\cdot1\cdot0{,}5=0{,}05\cdot10$.`, r`$\frac{0{,}5}{0{,}5}$.`], r`$1$ A`, {
        takeaway: r`Equilíbrio: $iLB=mg$.`,
      }),
    ],
    [
      exm(r`Espectrômetro de massa: íons acelerados por $1000$ V entram em $B=0{,}1$ T. Raio para um íon de carga $e$ e massa $20$ u ($1$ u $=1{,}66\times10^{-27}$ kg)?`, r`$r=\frac1B\sqrt{\frac{2mV}{q}}$.`, [r`A tensão dá a velocidade: $qV=\frac12mv^2$. Substituindo em $r=\frac{mv}{qB}$ sai a fórmula da dica.`, r`$\frac{1}{0{,}1}\sqrt{\frac{2\cdot3{,}32\times10^{-26}\cdot1000}{1{,}6\times10^{-19}}}=10\sqrt{4{,}15\times10^{-4}}$.`], r`$\approx0{,}20$ m`, {
        takeaway: r`Íons mais pesados fazem círculos maiores: é assim que se separam isótopos.`,
      }),
      exm(r`Cíclotron com $B=1$ T e raio $0{,}5$ m acelera prótons. Energia final?`, r`$v=\frac{qBR}{m}$.`, [r`No raio máximo, $v=\frac{qBR}{m}$; então $K=\frac12mv^2$.`, r`$K=\frac{q^2B^2R^2}{2m}=\frac{2{,}56\times10^{-38}\cdot0{,}25}{3{,}34\times10^{-27}}$.`], r`$\approx1{,}9\times10^{-12}$ J ($\approx12$ MeV)`, {
        takeaway: r`A energia final depende só de $B$ e do raio, não da tensão aplicada.`,
      }),
      exm(r`Carga entra a $30°$ com o campo uniforme. Qual a trajetória e o passo da hélice?`, r`Componente paralela não sente força.`, [r`Decomponha: $v\sin30°$ perpendicular (faz o círculo) e $v\cos30°$ paralela (segue reta).`, r`Hélice; passo $=v\cos30°\cdot T$.`], r`Hélice com passo $p=v\cos30°\frac{2\pi m}{qB}$`, {
        takeaway: r`Passo da hélice = componente paralela × período.`,
      }),
      exm(r`Força num fio semicircular de raio $R$ com corrente $i$ num campo perpendicular ao plano.`, r`Equivale ao fio reto entre as pontas.`, [r`Em campo uniforme, qualquer fio entre dois pontos sente a mesma força que o fio reto entre eles.`, r`$F=i(2R)B$.`], r`$2iRB$`, {
        takeaway: r`Campo uniforme: só importa o vetor do início ao fim do fio.`,
      }),
      exm(r`Efeito Hall: fita de $1$ mm de espessura, $i=2$ A, $B=1$ T, $n=8{,}5\times10^{28}$. Tensão Hall?`, r`$V_H=\frac{iB}{net}$.`, [r`Os portadores são desviados para um lado até o campo elétrico criado equilibrar a força magnética.`, r`$\frac{2}{8{,}5\times10^{28}\cdot1{,}6\times10^{-19}\cdot10^{-3}}$.`], r`$\approx0{,}15\,\mu$V`, {
        takeaway: r`Em metais, $n$ é enorme e a tensão Hall é minúscula; em semicondutores é bem maior.`,
      }),
    ],
    [
      exm(r`Mostre que uma espira em campo uniforme não sofre força resultante.`, r`$\oint d\vec L=\vec0$.`, [r`Percorrer a espira inteira volta ao ponto de partida: a soma dos $d\vec L$ é zero.`, r`$\vec F=i\left(\oint d\vec L\right)\times\vec B=\vec0$.`], r`Força resultante nula (só torque)`, {
        takeaway: r`Espira em campo uniforme: gira, mas não se desloca.`,
      }),
      exm(r`Espira de momento $\mu$ e inércia $I$ oscila em torno do alinhamento com $B$. Período?`, r`$\tau=-\mu B\theta$.`, [r`Para ângulo pequeno, $\sin\theta\approx\theta$: torque restaurador proporcional ao ângulo.`, r`$I\ddot\theta=-\mu B\theta$.`], r`$2\pi\sqrt{I/(\mu B)}$`, {
        takeaway: r`É a bússola oscilando antes de parar.`,
      }),
      exm(r`Cargas em campos $\vec E$ e $\vec B$ cruzados partindo do repouso: qual a trajetória?`, r`Velocidade de deriva $E/B$.`, [r`O campo elétrico acelera a carga; o magnético curva a trajetória e ela volta a parar.`, r`Combinação de deriva uniforme com movimento circular.`], r`Cicloide, avançando a $E/B$ na direção de $\vec E\times\vec B$`, {
        takeaway: r`$\vec E\times\vec B$ dá a direção de deriva, independentemente do sinal da carga.`,
      }),
      exm(r`Por que partículas carregadas ficam presas no campo magnético da Terra (cinturões de Van Allen)?`, r`Espiral e espelho magnético.`, [r`Espiralam em torno das linhas; perto dos polos o campo aumenta e as reflete de volta.`], r`Giram em torno das linhas e são refletidas onde o campo se intensifica`, {
        takeaway: r`Quando escapam perto dos polos, formam as auroras.`,
      }),
      exm(r`Raio de um elétron de $1$ MeV num campo de $0{,}1$ T (use $p=\sqrt{K^2+2Kmc^2}/c$).`, r`$mc^2=0{,}511$ MeV.`, [r`Relativístico: use o momento, não $mv$ clássico.`, r`$pc=\sqrt{1+1{,}022}=1{,}422$ MeV; $p=7{,}6\times10^{-22}$ kg·m/s.`, r`$r=\frac{p}{eB}$.`], r`$\approx4{,}7$ cm`, {
        takeaway: r`$r=p/(|q|B)$ vale sempre; só $p=mv$ deixa de valer em alta velocidade.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f3BiotSavart: Lesson = {
  slug: "lei-de-biot-savart",
  title: "Lei de Biot-Savart",
  summary: "Campo de elementos de corrente, fio reto, espira circular, arcos e força entre fios paralelos.",
  goals: [
    "Aplicar a lei de Biot-Savart",
    "Calcular os campos de fio, espira e arcos",
    "Calcular a força entre correntes paralelas",
  ],
  sections: [
    {
      id: "biot",
      title: "Correntes criam campo magnético: a Lei de Biot-Savart",
      blocks: [
        {
          type: "text",
          text: r`Na aula anterior vimos como um campo magnético dado empurra cargas e fios. Agora fazemos a pergunta inversa: **de onde vem o campo magnético?** A resposta são as correntes elétricas (cargas em movimento). A **Lei de Biot-Savart** é a receita exata para somar a contribuição de cada pedacinho de corrente e descobrir o campo $\vec B$ em qualquer ponto do espaço.`,
        },
        {
          type: "intuition",
          title: "O \"Coulomb do magnetismo\"",
          text: r`Assim como na Lei de Coulomb uma carguinha cria um campo elétrico que cai com $1/r^2$, em Biot-Savart cada pedacinho de fio $d\vec l$ cria um campinho magnético $d\vec B$ que também cai com $1/r^2$. A grande diferença é o produto vetorial $d\vec l\times\hat r$: enquanto o campo elétrico aponta direto para a carga, o campo magnético **gira em círculos ao redor do fio**.`,
        },
        {
          type: "formula",
          title: "Lei de Biot-Savart",
          text: r`$$d\vec B = \frac{\mu_0}{4\pi}\frac{i\,d\vec l\times\hat r}{r^2}, \qquad \mu_0 = 4\pi\times 10^{-7}\ \text{T}\cdot\text{m/A}$$ onde $i$ é a corrente, $d\vec l$ é o vetor de comprimento do pedacinho no sentido da corrente, $r$ é a distância do pedacinho até o ponto $P$ onde medimos o campo e $\hat r$ é o vetor unitário que aponta **do elemento $d\vec l$ até $P$**. Atalhos muito úteis: $\dfrac{\mu_0}{4\pi} = 10^{-7}$ e $\dfrac{\mu_0}{2\pi} = 2\times 10^{-7}$.`,
        },
        {
          type: "list",
          items: [
            r`**Regra da mão direita para fios:** coloque o **polegar** no sentido da corrente; seus **dedos curvados** mostram o sentido das linhas de campo (círculos em volta do fio).`,
            r`**Trechos alinhados dão zero:** se o prolongamento de um trecho reto de fio passa exatamente pelo ponto $P$, então $d\vec l$ e $\hat r$ são paralelos e $d\vec l\times\hat r = \vec 0$. Esse trecho não gera campo em $P$!`,
            r`**Princípio da superposição:** se um circuito tem vários trechos (retas e arcos), calcule o campo de cada pedaço e some vetorialmente levando em conta se cada um entra ($\otimes$) ou sai ($\odot$) do plano.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Um trecho reto de fio aponta diretamente para o ponto $P$ (o prolongamento do fio passa por $P$). Quanto esse trecho contribui para o campo magnético em $P$?`,
          options: [
            {
              label: r`Contribui com o valor máximo possível`,
              feedback: r`O máximo ocorre quando $d\vec l \perp \hat r$ ($\sin 90° = 1$). Quando o ponto está na linha do fio, o ângulo é $0°$ ou $180°$.`,
            },
            {
              label: r`Contribui com zero, pois $d\vec l$ e $\hat r$ são paralelos`,
              correct: true,
              feedback: r`Isso! Como $d\vec l \parallel \hat r$, o produto vetorial $d\vec l\times\hat r$ é nulo. Esse truque simplifica muito fios dobrados em "L" ou com arcos.`,
            },
          ],
        },
      ],
    },
    {
      id: "resultados",
      title: "Resultados que você precisa saber (e como combinar)",
      blocks: [
        {
          type: "text",
          text: r`Integrar a Lei de Biot-Savart do zero em toda questão dá muito trabalho. Em vez disso, memorizamos os três formatos fundamentais obtidos por essa integral e combinamos seus pedaços por superposição:`,
        },
        {
          type: "formula",
          title: "Campos clássicos obtidos por Biot-Savart",
          text: r`$$\begin{array}{l|c}\text{Geometria} & \text{Módulo do campo } B \\\hline \text{Fio reto infinito (distância } r\text{)} & \dfrac{\mu_0 i}{2\pi r} \\[8pt] \text{Centro de espira circular (raio } R\text{)} & \dfrac{\mu_0 i}{2R} \\[8pt] \text{Eixo de espira circular (a distância } z\text{)} & \dfrac{\mu_0 i R^2}{2(R^2+z^2)^{3/2}} \\[8pt] \text{Arco circular de ângulo } \phi\ \text{(em radianos)} & \dfrac{\mu_0 i \phi}{4\pi R}\end{array}$$`,
        },
        {
          type: "compare",
          title: "Fio reto infinito vs. Centro da espira (não troque o π!)",
          left: {
            label: "Fio reto infinito",
            tone: "neutral",
            items: [
              r`Fórmula: $B = \dfrac{\mu_0 i}{2\pi r}$ (**tem $\pi$** no denominador).`,
              r`Campo cai com $1/r$ à medida que você se afasta.`,
              r`Mão direita: **polegar** na corrente, dedos mostram o giro de $\vec B$.`,
            ],
          },
          right: {
            label: "Centro da espira circular",
            tone: "neutral",
            items: [
              r`Fórmula: $B = \dfrac{\mu_0 i}{2R}$ (**sem $\pi$** no denominador!).`,
              r`O $\pi$ cancelou porque o comprimento da espira é $2\pi R$.`,
              r`Mão direita: **dedos** na corrente, polegar aponta $\vec B$ no eixo.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Atenção nos arcos:** na fórmula $B = \dfrac{\mu_0 i \phi}{4\pi R}$, o ângulo $\phi$ precisa estar obrigatoriamente em **radianos**. Confira: para uma volta inteira ($\phi = 2\pi$), ela vira $\dfrac{\mu_0 i}{2R}$ (espira completa); para meio círculo ($\phi = \pi$), dá $\dfrac{\mu_0 i}{4R}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Fio longo e superposição de dois fios",
          open: true,
          statement: r`Um fio reto muito longo conduz $i = 10\ \text{A}$. (a) Qual o campo magnético a $5\ \text{cm}$ do fio? (b) Se colocarmos um segundo fio paralelo a $10\ \text{cm}$ do primeiro, também com $10\ \text{A}$, qual será o campo no ponto médio entre eles quando as correntes têm o mesmo sentido e quando têm sentidos opostos?`,
          understand: r`Para um fio só, usamos $B = \frac{\mu_0 i}{2\pi r}$. Para dois fios, o ponto médio fica a $r = 5\ \text{cm}$ de cada um; precisamos usar a regra da mão direita para ver se os dois vetores $\vec B_1$ e $\vec B_2$ apontam para o mesmo lado ou para lados opostos.`,
          steps: [
            r`**Item (a):** converta $r = 5\ \text{cm} = 0{,}05\ \text{m}$ e use o atalho $\dfrac{\mu_0}{2\pi} = 2\times 10^{-7}$: $$B_1 = \frac{\mu_0 i}{2\pi r} = \frac{(2\times 10^{-7})\cdot 10}{0{,}05} = \frac{2\times 10^{-6}}{0{,}05} = 4\times 10^{-5}\ \text{T}.$$`,
            r`**Item (b), correntes no mesmo sentido (ex.: ambas para cima):** pela mão direita, à direita do fio 1 o campo $\vec B_1$ **entra** na página ($\otimes$); à esquerda do fio 2, $\vec B_2$ **sai** da página ($\odot$). Como têm mesmo módulo ($4\times 10^{-5}\ \text{T}$) e sentidos opostos, eles se cancelam: $B_{\text{res}} = 0$.`,
            r`**Item (b), correntes em sentidos opostos:** invertendo a corrente do fio 2, $\vec B_2$ também passa a **entrar** na página ($\otimes$) no ponto médio. Agora os dois campos somam: $$B_{\text{res}} = B_1 + B_2 = 4\times 10^{-5} + 4\times 10^{-5} = 8\times 10^{-5}\ \text{T}.$$`,
          ],
          answer: r`(a) $4\times 10^{-5}\ \text{T}$; (b) $0$ (mesmo sentido) e $8\times 10^{-5}\ \text{T}$ (sentidos opostos)`,
          takeaway: r`Entre dois fios paralelos: correntes no mesmo sentido geram campos opostos no meio; correntes em sentidos opostos somam seus campos no meio.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Fio dobrado com arco circular",
          open: true,
          statement: r`Um fio longo conduz corrente $i$ em linha reta até chegar a um semicírculo de raio $R$ centrado no ponto $P$, contorna o semicírculo e continua em linha reta na mesma direção original (apontando para longe de $P$). Calcule o campo magnético em $P$.`,
          understand: r`Dividimos o fio em três partes: trecho reto 1, arco semicircular e trecho reto 2. Antes de integrar qualquer coisa, verificamos o alinhamento dos trechos retos com o ponto $P$.`,
          steps: [
            r`**Analise os dois trechos retos:** ambos estão sobre a reta que passa pelo ponto $P$, logo em cada pedaço $d\vec l$ é paralelo (ou antiparalelo) a $\hat r$. Assim, $d\vec l\times\hat r = \vec 0$ e os dois trechos retos contribuem com **zero** em $P$.`,
            r`**Calcule a contribuição do semicírculo:** é um arco de ângulo $\phi = \pi\ \text{rad}$ e raio $R$: $$B = \frac{\mu_0 i \phi}{4\pi R} = \frac{\mu_0 i \pi}{4\pi R} = \frac{\mu_0 i}{4R}.$$`,
          ],
          answer: r`$B = \dfrac{\mu_0 i}{4R}$`,
          pitfalls: [
            r`Tentar somar campos de fio infinito aos dois trechos retos — quando o prolongamento do fio passa por $P$, sua contribuição é nula!`,
          ],
        },
      ],
    },
    {
      id: "forca",
      title: "Força entre fios paralelos",
      blocks: [
        {
          type: "text",
          text: r`Dois fios paralelos com corrente exercem força um sobre o outro sem nem se encostar. O mecanismo tem dois passos: o fio 1 cria um campo magnético $\vec B_1$ no lugar onde está o fio 2; em seguida, as cargas em movimento do fio 2 sentem a força $\vec F_{21} = i_2\vec L\times\vec B_1$.`,
        },
        {
          type: "formula",
          title: "Força por unidade de comprimento entre fios paralelos",
          text: r`$$\frac{F}{L} = \frac{\mu_0 i_1 i_2}{2\pi d}$$ onde $d$ é a distância entre os fios e $i_1, i_2$ são suas correntes. **Regra do sentido:** correntes no **mesmo sentido se atraem**; correntes em **sentidos opostos se repelem**.`,
        },
        {
          type: "intuition",
          title: "Por que correntes iguais se atraem (o contrário das cargas)?",
          text: r`Faça o teste com a mão direita: imagine dois fios verticais com correntes subindo ($\uparrow$). À direita do fio 1, o campo $\vec B_1$ entra na página ($\otimes$). No fio 2, $\vec F = i_2\vec L\times\vec B_1$ cruza "para cima" ($\uparrow$) com "entrando" ($\otimes$), dando uma força **para a esquerda** — puxando o fio 2 na direção do fio 1!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Força entre dois cabos paralelos",
          open: true,
          statement: r`Dois cabos paralelos de $L = 2\ \text{m}$ de comprimento estão separados por $d = 4\ \text{cm}$ e conduzem correntes de $i_1 = 5\ \text{A}$ e $i_2 = 10\ \text{A}$ em sentidos opostos. Qual é a força magnética sobre cada cabo?`,
          understand: r`Aplicamos a fórmula da força por unidade de comprimento, multiplicamos por $L = 2\ \text{m}$ e determinamos se é atração ou repulsão pelo sentido relativo das correntes.`,
          steps: [
            r`**Converta a distância:** $d = 4\ \text{cm} = 0{,}04\ \text{m}$.`,
            r`**Calcule a força por metro** usando $\dfrac{\mu_0}{2\pi} = 2\times 10^{-7}$: $$\frac{F}{L} = \frac{(2\times 10^{-7})\cdot 5\cdot 10}{0{,}04} = \frac{10^{-5}}{0{,}04} = 2{,}5\times 10^{-4}\ \text{N/m}.$$`,
            r`**Multiplique pelo comprimento $L = 2\ \text{m}$:** $$F = (2{,}5\times 10^{-4})\cdot 2 = 5\times 10^{-4}\ \text{N}.$$ Como as correntes têm sentidos opostos, a força é de **repulsão**.`,
          ],
          answer: r`$5\times 10^{-4}\ \text{N}$, de repulsão`,
        },
        {
          type: "checkpoint",
          question: r`Dois fios paralelos conduzem correntes de $3\ \text{A}$ e $6\ \text{A}$ no **mesmo sentido**. O que podemos afirmar sobre as forças magnéticas entre eles?`,
          options: [
            {
              label: r`Os fios se atraem, e o fio de 6 A sofre o dobro da força`,
              feedback: r`Pela fórmula $F/L = \mu_0 i_1 i_2/(2\pi d)$ (e pela 3ª Lei de Newton), a força depende do produto $i_1 i_2$ e tem o **mesmo módulo** nos dois fios.`,
            },
            {
              label: r`Os fios se atraem com forças de mesmo módulo`,
              correct: true,
              feedback: r`Correto! Correntes no mesmo sentido se atraem, e pela ação e reação as duas forças têm exatamente o mesmo módulo.`,
            },
            {
              label: r`Os fios se repelem com forças de mesmo módulo`,
              feedback: r`Cuidado: ao contrário das cargas elétricas, correntes no mesmo sentido se **atraem**.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Campo a $2$ cm de um fio com $5$ A.`, r`$\frac{\mu_0i}{2\pi r}$.`, [r`$\frac{\mu_0}{2\pi}=2\times10^{-7}$.`, r`$\frac{2\times10^{-7}\cdot5}{0{,}02}$.`], r`$5\times10^{-5}$ T`, {
        takeaway: r`Fio: $B=2\times10^{-7}\,i/r$.`,
      }),
      exm(r`Centro de uma espira de raio $10$ cm com $2$ A.`, r`$\frac{\mu_0i}{2R}$.`, [r`$2R=0{,}2$ m.`, r`$\frac{4\pi\times10^{-7}\cdot2}{0{,}2}$.`], r`$\approx1{,}26\times10^{-5}$ T`, {
        takeaway: r`Espira: $\mu_0i/(2R)$, sem $\pi$ no denominador.`,
      }),
      exm(r`Fios paralelos com correntes no mesmo sentido: atraem ou repelem?`, r`Regra.`, [r`O campo de um fio, no outro, combinado com $i\vec L\times\vec B$, aponta para o primeiro.`, r`Atraem.`], r`Atraem`, {
        takeaway: r`Correntes: iguais se atraem (o contrário das cargas).`,
      }),
      exm(r`Distância ao fio dobra: campo?`, r`$1/r$.`, [r`$B\propto\frac1r$.`, r`Metade.`], r`Cai pela metade`, {
        takeaway: r`Fio: $1/r$ (não $1/r^2$).`,
      }),
      exm(r`Bobina chata de $50$ espiras, raio $5$ cm, $1$ A. Campo no centro?`, r`$N\frac{\mu_0i}{2R}$.`, [r`Cada espira contribui igual; $2R=0{,}1$ m.`, r`$50\cdot\frac{4\pi\times10^{-7}}{0{,}1}$.`], r`$\approx6{,}3\times10^{-4}$ T`, {
        takeaway: r`$N$ espiras juntas: multiplique por $N$.`,
      }),
    ],
    [
      exm(r`Dois fios de $1$ m a $1$ m com $1$ A cada. Força?`, r`$\frac{\mu_0i^2}{2\pi d}$.`, [r`$\frac FL=2\times10^{-7}\cdot\frac{1\cdot1}{1}$.`, r`$2\times10^{-7}$.`], r`$2\times10^{-7}$ N (antiga definição do ampère)`, {
        takeaway: r`Forças entre fios comuns são pequenas.`,
      }),
      exm(r`Dois fios paralelos a $10$ cm com $5$ A em sentidos opostos. Campo no meio?`, r`Os campos se somam no meio.`, [r`Correntes opostas: no meio, os dois campos apontam para o mesmo lado (confira com a mão direita).`, r`Cada um a $0{,}05$ m: $2\cdot\frac{2\times10^{-7}\cdot5}{0{,}05}$.`], r`$4\times10^{-5}$ T`, {
        pitfalls: [r`Achar que se cancelam: com correntes **iguais**, sim; com opostas, se somam entre os fios.`],
        takeaway: r`Entre fios: correntes opostas somam, iguais cancelam.`,
      }),
      exm(r`Semicírculo de raio $R$ com corrente $i$. Campo no centro?`, r`Arco de $\pi$.`, [r`Arco com $\phi=\pi$.`, r`$\frac{\mu_0i\pi}{4\pi R}$.`], r`$\frac{\mu_0i}{4R}$`, {
        takeaway: r`Arco: fração $\phi/2\pi$ do campo da espira.`,
      }),
      exm(r`Campo no eixo de uma espira ($R=5$ cm, $i=2$ A) a $z=5$ cm.`, r`$\frac{\mu_0iR^2}{2(R^2+z^2)^{3/2}}$.`, [r`$R^2+z^2=0{,}005$ m².`, r`$\frac{4\pi\times10^{-7}\cdot2\cdot0{,}0025}{2\cdot(0{,}005)^{1{,}5}}=\frac{6{,}28\times10^{-9}}{7{,}07\times10^{-4}}$.`], r`$\approx8{,}9\times10^{-6}$ T`, {
        takeaway: r`Com $z=0$, a fórmula do eixo volta a $\mu_0i/2R$.`,
      }),
      exm(r`Fio infinito dobrado em "L" no ponto P (canto). Campo num ponto a $d$ do canto, na continuação de um dos ramos?`, r`O ramo alinhado não contribui; o outro é semi-infinito.`, [r`No ramo alinhado com o ponto, $d\vec l\parallel\hat r$: contribuição zero.`, r`O outro ramo é semi-infinito e o ponto está na perpendicular pela ponta: metade do fio infinito.`, r`$B=\frac{\mu_0i}{4\pi d}$.`], r`$\frac{\mu_0i}{4\pi d}$`, {
        takeaway: r`Fio semi-infinito, visto da perpendicular pela ponta: metade do infinito.`,
      }),
    ],
    [
      exm(r`Campo no centro de um quadrado de lado $a$ com corrente $i$.`, r`Quatro segmentos finitos: $B=\frac{\mu_0i}{4\pi s}(\sin\theta_1+\sin\theta_2)$.`, [r`Cada lado a $s=a/2$ com $45°$: $\frac{\mu_0i}{4\pi(a/2)}\sqrt2$.`, r`Os quatro lados dão campo no mesmo sentido. Vezes $4$.`], r`$B=\frac{2\sqrt2\,\mu_0i}{\pi a}$`, {
        takeaway: r`Segmento finito: $\frac{\mu_0i}{4\pi s}(\sin\theta_1+\sin\theta_2)$.`,
      }),
      exm(r`Deduza o campo de um fio infinito por Biot-Savart.`, r`$dB=\frac{\mu_0i}{4\pi}\frac{d\,dx}{(x^2+d^2)^{3/2}}$.`, [r`Todos os pedacinhos dão campo no mesmo sentido; $|d\vec l\times\hat r|=dx\cdot\frac{d}{\sqrt{x^2+d^2}}$.`, r`$\int_{-\infty}^\infty\frac{d\,dx}{(x^2+d^2)^{3/2}}=\frac2d$.`], r`$B=\frac{\mu_0i}{2\pi d}$`, {
        takeaway: r`Mesma integral do campo elétrico do fio infinito.`,
      }),
      exm(r`Bobinas de Helmholtz (raio $R$, separadas por $R$, $N$ espiras, $i$). Campo no meio?`, r`Cada uma a $z=R/2$.`, [r`$R^2+\frac{R^2}{4}=\frac{5R^2}{4}$; as duas somam.`, r`$2N\frac{\mu_0iR^2}{2(5R^2/4)^{3/2}}$.`], r`$B=\left(\frac45\right)^{3/2}\frac{\mu_0Ni}{R}\approx0{,}716\frac{\mu_0Ni}{R}$`, {
        takeaway: r`Helmholtz dá um campo muito uniforme no meio.`,
      }),
      exm(r`Dois fios paralelos a $d$ com $i$ e $2i$ no mesmo sentido. Onde o campo é nulo?`, r`Entre eles: $\frac{i}{x}=\frac{2i}{d-x}$.`, [r`Mesmo sentido: entre os fios os campos são opostos.`, r`$d-x=2x$.`], r`A $d/3$ do fio com $i$`, {
        takeaway: r`Campo nulo fica mais perto do fio de corrente menor.`,
      }),
      exm(r`Disco de carga $Q$ e raio $R$ girando a $\omega$. Campo no centro.`, r`Anéis com corrente $di=\frac{\omega}{2\pi}\sigma2\pi r\,dr$.`, [r`Cada anel de carga girando é uma espira de corrente.`, r`$dB=\frac{\mu_0di}{2r}=\frac{\mu_0\omega\sigma}{2}dr$.`, r`Integre de $0$ a $R$ e use $\sigma=\frac{Q}{\pi R^2}$.`], r`$B=\frac{\mu_0\omega\sigma R}{2}=\frac{\mu_0\omega Q}{2\pi R}$`, {
        takeaway: r`Carga girando = corrente.`,
      }),
    ],
    [
      exm(r`Longe de uma espira, mostre que o campo no eixo é $\frac{\mu_0}{2\pi}\frac{\mu}{z^3}$.`, r`$z\gg R$.`, [r`$\frac{\mu_0iR^2}{2z^3}=\frac{\mu_0}{2\pi}\frac{i\pi R^2}{z^3}$.`, r`Com $\mu=i\pi R^2$.`], r`Como um dipolo magnético`, {
        takeaway: r`Espira de longe = dipolo magnético ($1/r^3$), igual ao dipolo elétrico.`,
      }),
      exm(r`Corrente de $1$ A num fio a $1$ m de uma bússola; o campo da Terra é $2\times10^{-5}$ T horizontal. Quanto a agulha desvia (fio perpendicular ao campo da Terra)?`, r`$\tan\theta=\frac{B_{fio}}{B_T}$.`, [r`O campo do fio é perpendicular ao da Terra; a agulha aponta para a resultante.`, r`$B=2\times10^{-7}$ T; $\tan\theta=0{,}01$.`], r`$\approx0{,}57°$`, {
        takeaway: r`Foi assim que Ørsted descobriu o eletromagnetismo.`,
      }),
      exm(r`Uma carga $q$ a $v$ produz em $\vec r$ o campo $\frac{\mu_0}{4\pi}\frac{q\vec v\times\hat r}{r^2}$. Campo de um próton a $10^6$ m/s a $1$ mm, perpendicular.`, r`Substitua.`, [r`$\frac{\mu_0}{4\pi}=10^{-7}$; $r^2=10^{-6}$.`, r`$10^{-7}\cdot\frac{1{,}6\times10^{-19}\cdot10^6}{10^{-6}}$.`], r`$1{,}6\times10^{-14}$ T`, {
        takeaway: r`Uma carga sozinha gera campo magnético desprezível.`,
      }),
      exm(r`Força entre dois fios de alta tensão a $1$ m com $1000$ A em sentidos opostos, por metro.`, r`$\frac{\mu_0i^2}{2\pi d}$.`, [r`$\frac FL=2\times10^{-7}\cdot\frac{1000^2}{1}$.`, r`$2\times10^{-7}\cdot10^6$.`], r`$0{,}2$ N/m (repulsão)`, {
        takeaway: r`Sentidos opostos se repelem.`,
      }),
      exm(r`Espira circular com $i$ e outra coaxial muito longe ($z\gg R$). Força entre elas?`, r`$F=\nabla(\mu\cdot B)$, $B\propto z^{-3}$.`, [r`O campo da primeira no lugar da segunda é de dipolo: $B=\frac{\mu_0\mu_1}{2\pi z^3}$.`, r`$F=\mu_2\frac{dB}{dz}=\frac{3\mu_0\mu_1\mu_2}{2\pi z^4}$.`], r`$F\propto1/z^4$`, {
        takeaway: r`Força entre dipolos cai com $1/r^4$.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f3Ampere: Lesson = {
  slug: "lei-de-ampere",
  title: "Lei de Ampère",
  summary: "Lei de Ampère, campo dentro e fora de fios grossos, solenoides e toroides.",
  goals: [
    "Aplicar a lei de Ampère com simetria",
    "Calcular o campo de solenoides e toroides",
    "Achar o campo dentro de condutores",
  ],
  sections: [
    {
      id: "ampere",
      title: "Ampère é o \"Gauss do magnetismo\"",
      blocks: [
        {
          type: "text",
          text: r`A Lei de Biot-Savart funciona sempre, mas pode gerar integrais bem trabalhosas. Quando a distribuição de correntes tem **alta simetria** (fios retos infinitos, cilindros, solenoides longos ou toroides), a **Lei de Ampère** transforma uma integral difícil numa conta de uma linha só.`,
        },
        {
          type: "intuition",
          title: "Circulação numa curva em vez de fluxo numa superfície",
          text: r`Na Lei de Gauss, você envolvia as cargas com uma **superfície fechada** e somava o fluxo do campo elétrico. Na Lei de Ampère, você envolve as correntes com uma **curva fechada** (chamada *curva amperiana*) e "caminha" ao longo dela somando o quanto do campo $\vec B$ aponta na direção do caminho.`,
        },
        {
          type: "formula",
          title: "Lei de Ampère",
          text: r`$$\oint \vec B\cdot d\vec l = \mu_0\, i_{\text{env}}$$ onde $d\vec l$ é um pequeno deslocamento tangente à curva fechada e $i_{\text{env}}$ é a **corrente líquida que atravessa** a região delimitada pela curva (com sinal dado pela regra da mão direita: dedos curvados no sentido de percurso da curva; polegar define o sentido positivo para $i_{\text{env}}$).`,
        },
        {
          type: "recipe",
          title: "Roteiro em 5 passos para aplicar a Lei de Ampère",
          steps: [
            r`**Descubra a forma de $\vec B$ pela simetria:** veja para onde apontam as linhas de campo (círculos, retas paralelas, etc.).`,
            r`**Escolha a curva amperiana:** trace uma curva fechada onde $\vec B$ seja **tangente e de módulo constante** (ou **perpendicular**, onde $\vec B\cdot d\vec l = 0$).`,
            r`**Resolva o lado esquerdo:** $\oint \vec B\cdot d\vec l$ vira simplesmente $B\cdot(\text{comprimento da parte útil da curva})$.`,
            r`**Conte a corrente envolvida $i_{\text{env}}$:** some apenas as correntes que **furam** o interior da curva, usando a mão direita para os sinais.`,
            r`**Iguale e isole $B$:** faça $B\cdot L_{\text{útil}} = \mu_0 i_{\text{env}}$ e resolva para $B$.`,
          ],
        },
        {
          type: "compare",
          title: "Quando Ampère resolve vs. Quando você precisa de Biot-Savart",
          left: {
            label: "Ampère calcula rápido (muita simetria)",
            tone: "good",
            items: [
              r`Fio reto infinito e cabo coaxial.`,
              r`Fio cilíndrico grosso (por dentro e por fora).`,
              r`Solenoide ideal e toroide.`,
              r`Placa plana infinita com corrente superficial.`,
            ],
          },
          right: {
            label: "Use Biot-Savart (falta simetria)",
            tone: "bad",
            items: [
              r`Espira circular (no centro ou no eixo).`,
              r`Arco de circunferência.`,
              r`Segmento reto finito ou fio dobrado em L.`,
              r`A Lei de Ampère continua verdadeira, mas $B$ não sai da integral!`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** se $\oint\vec B\cdot d\vec l = 0$ numa curva porque $i_{\text{env}} = 0$, isso **não** significa que $\vec B = \vec 0$ em todo ponto da curva! Correntes do lado de fora criam campo ali, apenas com circulação líquida nula ao dar a volta completa.`,
        },
        {
          type: "checkpoint",
          question: r`Por que não usamos a Lei de Ampère para calcular o campo no centro de uma única espira circular?`,
          options: [
            {
              label: r`Porque a Lei de Ampère é falsa para fios curvos`,
              feedback: r`A Lei de Ampère é uma lei fundamental e vale para qualquer corrente estacionária — o problema não é validade, é praticidade para calcular.`,
            },
            {
              label: r`Porque falta simetria para tirar $|\vec B|$ constante de dentro da integral`,
              correct: true,
              feedback: r`Exato! Sem uma curva simples onde $|\vec B|$ seja constante e tangente (ou perpendicular), não conseguimos isolar $B$ da integral $\oint \vec B\cdot d\vec l$.`,
            },
          ],
        },
      ],
    },
    {
      id: "resultados",
      title: "Resultados clássicos: fio grosso, solenoide e toroide",
      blocks: [
        {
          type: "text",
          text: r`Aplicando o roteiro de 5 passos às três geometrias mais cobradas em prova, obtemos resultados que vale a pena entender e ter na ponta da língua:`,
        },
        {
          type: "formula",
          title: "Campos clássicos da Lei de Ampère",
          text: r`$$\begin{array}{l|c|c}\text{Geometria} & \text{Dentro} & \text{Fora} \\\hline \text{Fio grosso uniforme (raio } R\text{)} & B = \dfrac{\mu_0 i r}{2\pi R^2}\ (r<R) & B = \dfrac{\mu_0 i}{2\pi r}\ (r\ge R) \\[8pt] \text{Solenoide ideal (}n=N/\ell\text{ espiras/m)} & B = \mu_0 n i & B = 0 \\[8pt] \text{Toroide (}N\text{ espiras totais)} & B = \dfrac{\mu_0 N i}{2\pi r} & B = 0\end{array}$$`,
        },
        {
          type: "intuition",
          title: "Por que o campo cresce linearmente dentro do fio grosso?",
          text: r`Se a corrente $i$ se distribui de forma uniforme pela área $\pi R^2$, uma curva circular menor de raio $r < R$ só abraça a fração $\dfrac{\pi r^2}{\pi R^2} = \dfrac{r^2}{R^2}$ da corrente total. Na Lei de Ampère, $B(2\pi r) = \mu_0 i\dfrac{r^2}{R^2}$: o $r^2$ dividido por $r$ deixa $B \propto r$! O campo começa em zero no eixo central, cresce em linha reta até o máximo na superfície ($r = R$) e depois cai com $1/r$ do lado de fora.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Campo dentro e fora de um fio grosso",
          open: true,
          statement: r`Um condutor cilíndrico longo de raio $R = 4\ \text{mm}$ conduz uma corrente uniforme de $i = 12\ \text{A}$. Calcule o campo magnético a $r = 2\ \text{mm}$ (dentro) e a $r = 8\ \text{mm}$ (fora) do eixo.`,
          understand: r`Para $r = 2\ \text{mm} < R$, só parte da corrente fura a curva amperiana de raio $r$. Para $r = 8\ \text{mm} > R$, toda a corrente $i = 12\ \text{A}$ está dentro da curva.`,
          steps: [
            r`**Para $r = 2\ \text{mm}$ (dentro do fio):** a fração da área envolvida é $\dfrac{r^2}{R^2} = \left(\dfrac{2}{4}\right)^2 = \dfrac{1}{4}$, então $i_{\text{env}} = 12\cdot\dfrac{1}{4} = 3\ \text{A}$. Aplicando Ampère ($B\cdot 2\pi r = \mu_0 i_{\text{env}}$): $$B = \frac{\mu_0 i_{\text{env}}}{2\pi r} = \frac{(2\times 10^{-7})\cdot 3}{2\times 10^{-3}} = 3\times 10^{-4}\ \text{T}.$$`,
            r`**Para $r = 8\ \text{mm}$ (fora do fio):** toda a corrente está envolvida ($i_{\text{env}} = 12\ \text{A}$): $$B = \frac{\mu_0 i}{2\pi r} = \frac{(2\times 10^{-7})\cdot 12}{8\times 10^{-3}} = 3\times 10^{-4}\ \text{T}.$$`,
          ],
          answer: r`$3\times 10^{-4}\ \text{T}$ em ambos os pontos`,
          takeaway: r`Repare na simetria: a metade do raio ($R/2$) e o dobro do raio ($2R$) dão exatamente o mesmo módulo de campo ($B_{\max}/2$).`,
        },
        {
          type: "warning",
          text: r`**Não confunda $n$ com $N$:** no solenoide entra $n = N/\ell$ (espiras **por metro**), e o campo interno $\mu_0 n i$ é uniforme — não depende do raio do solenoide nem da distância ao centro. Já no toroide entra o total $N$ de espiras, e o campo dentro cai com $1/r$ (é mais forte na parte interna do anel do que na externa).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Campo no interior de um solenoide",
          open: true,
          statement: r`Um solenoide longo de comprimento $\ell = 30\ \text{cm}$ possui $N = 600$ espiras e conduz $i = 2\ \text{A}$. Qual é o módulo do campo magnético no seu interior?`,
          understand: r`Para o solenoide ideal usamos $B = \mu_0 n i$, lembrando de calcular primeiro a densidade linear de espiras $n = N/\ell$ com $\ell$ em metros.`,
          steps: [
            r`**Converta o comprimento e ache $n$:** com $\ell = 30\ \text{cm} = 0{,}30\ \text{m}$, $$n = \frac{N}{\ell} = \frac{600}{0{,}30} = 2000\ \text{espiras/m}.$$`,
            r`**Calcule $B = \mu_0 n i$:** $$B = (4\pi\times 10^{-7})\cdot 2000\cdot 2 = 1{,}6\pi\times 10^{-3}\ \text{T} \approx 5{,}0\times 10^{-3}\ \text{T}.$$`,
          ],
          answer: r`$\approx 5{,}0\times 10^{-3}\ \text{T}$ ($5{,}0\ \text{mT}$)`,
        },
        {
          type: "checkpoint",
          question: r`Num fio cilíndrico maciço de raio $R$ com corrente uniforme, onde o módulo do campo magnético atinge o seu valor máximo?`,
          options: [
            {
              label: r`No eixo central ($r = 0$)`,
              feedback: r`Em $r = 0$, a curva amperiana não envolve nenhuma corrente, então $B = 0$.`,
            },
            {
              label: r`Na superfície do fio ($r = R$)`,
              correct: true,
              feedback: r`Isso mesmo! Até $r = R$ o campo cresce linearmente ($B \propto r$); a partir da superfície, toda a corrente já foi envolvida e $B$ passa a cair com $1/r$.`,
            },
            {
              label: r`Muito longe do fio ($r \gg R$)`,
              feedback: r`Fora do fio o campo cai com $1/r$, ficando cada vez menor quanto mais você se afasta.`,
            },
          ],
        },
      ],
    },
    {
      id: "maxwell",
      title: "Corrente de deslocamento: o ajuste de Maxwell",
      blocks: [
        {
          type: "text",
          text: r`Enquanto um capacitor carrega, existe corrente $i$ nos fios, mas **não passa carga pelo vácuo entre as placas**. Se você desenhar uma curva amperiana em volta do fio e fechá-la com uma superfície plana cortando o fio, $i_{\text{env}} = i$. Se estufar essa mesma superfície para passar *entre* as placas do capacitor, $i_{\text{env}} = 0$! A mesma curva daria dois resultados diferentes para $\oint \vec B\cdot d\vec l$.`,
        },
        {
          type: "formula",
          title: "Lei de Ampère-Maxwell",
          text: r`$$\oint \vec B\cdot d\vec l = \mu_0\left(i + i_d\right), \qquad i_d = \varepsilon_0\frac{d\Phi_E}{dt}$$ onde $i_d$ é a **corrente de deslocamento** e $\Phi_E = \int\vec E\cdot d\vec A$ é o fluxo do campo elétrico.`,
        },
        {
          type: "intuition",
          title: "Um campo elétrico que varia faz o papel de corrente",
          text: r`Entre as placas do capacitor em carga, o campo elétrico $\vec E$ está crescendo, e seu fluxo vale $\Phi_E = Q/\varepsilon_0$. Derivando no tempo, temos $i_d = \varepsilon_0 \frac{d(Q/\varepsilon_0)}{dt} = \frac{dQ}{dt} = i$! Ou seja, a variação do campo elétrico "continua" a corrente através do espaço vazio — e essa conexão (campo elétrico variável cria campo magnético, e vice-versa) é a origem das **ondas eletromagnéticas**.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Solenoide com $1000$ espiras/m e $1$ A.`, r`$\mu_0ni$.`, [r`$B=4\pi\times10^{-7}\cdot1000\cdot1$.`, r`$4\pi\times10^{-4}$.`], r`$\approx1{,}26\times10^{-3}$ T`, {
        takeaway: r`Solenoide: $B=\mu_0ni$.`,
      }),
      exm(r`Campo fora de um solenoide ideal.`, r`Ideal.`, [r`As contribuições das espiras se cancelam fora do solenoide ideal (infinito e bem enrolado).`, r`Zero.`], r`Zero`, {
        takeaway: r`Solenoide ideal: campo só dentro.`,
      }),
      exm(r`Circulação de $\vec B$ numa curva que envolve $3$ A e $-1$ A.`, r`$\mu_0i_{env}$.`, [r`Corrente líquida envolvida: $3-1=2$ A.`, r`$\mu_0\cdot2$.`], r`$\approx2{,}5\times10^{-6}$ T·m`, {
        takeaway: r`Some as correntes com sinal.`,
      }),
      exm(r`Campo no eixo central de um fio grosso.`, r`$r=0$.`, [r`$B=\frac{\mu_0ir}{2\pi R^2}$ com $r=0$; nenhuma corrente envolvida.`, r`Zero.`], r`Zero`, {
        takeaway: r`No centro do fio grosso, $B=0$; máximo na superfície.`,
      }),
      exm(r`Dobrar o número de espiras de um solenoide de mesmo comprimento: campo?`, r`$n$ dobra.`, [r`$n=N/\ell$ dobra.`, r`Dobra.`], r`Dobra`, {
        takeaway: r`$B\propto n$ (espiras por metro).`,
      }),
    ],
    [
      exm(r`Fio de raio $2$ mm com $10$ A uniforme. Campo a $1$ mm do centro.`, r`$\frac{\mu_0ir}{2\pi R^2}$.`, [r`Dentro do fio: só a fração $\frac{r^2}{R^2}=\frac14$ da corrente é envolvida.`, r`$\frac{2\times10^{-7}\cdot10\cdot10^{-3}}{4\times10^{-6}}$.`], r`$5\times10^{-4}$ T`, {
        takeaway: r`Dentro do fio, use só a corrente envolvida.`,
      }),
      exm(r`Mesmo fio na superfície.`, r`$\frac{\mu_0i}{2\pi R}$.`, [r`Na superfície, toda a corrente é envolvida.`, r`$\frac{2\times10^{-6}}{2\times10^{-3}}$.`], r`$10^{-3}$ T (o máximo)`, {
        takeaway: r`Campo do fio grosso: sobe até a superfície e depois cai com $1/r$.`,
      }),
      exm(r`Toroide com $500$ espiras e $3$ A, raio médio $10$ cm.`, r`$\frac{\mu_0Ni}{2\pi r}$.`, [r`Curva circular dentro do toroide envolve $N$ vezes a corrente: $Ni=1500$ A.`, r`$\frac{2\times10^{-7}\cdot1500}{0{,}1}$.`], r`$3\times10^{-3}$ T`, {
        takeaway: r`Toroide: $N$ total (não por metro) e o raio da curva.`,
      }),
      exm(r`Corrente num solenoide de $2000$ espiras/m para $B=0{,}01$ T.`, r`$i=\frac{B}{\mu_0n}$.`, [r`$\mu_0n=4\pi\times10^{-7}\cdot2000=2{,}51\times10^{-3}$.`, r`$\frac{0{,}01}{2{,}51\times10^{-3}}$.`], r`$\approx4$ A`, {
        takeaway: r`Isole a grandeza antes de substituir.`,
      }),
      exm(r`Por que a lei de Ampère não dá o campo de uma espira circular facilmente?`, r`Simetria.`, [r`O campo não tem módulo constante ao longo de nenhuma curva simples.`, r`Sem isso, $B$ não sai da integral.`], r`Falta simetria para tirar $B$ da integral`, {
        takeaway: r`Sem simetria, use Biot-Savart.`,
      }),
    ],
    [
      exm(r`Cabo coaxial: fio interno com $i$ e casca externa com $-i$. Campo entre os condutores e fora?`, r`Ampère.`, [r`Curva circular entre os condutores envolve só $i$; fora, envolve $i-i$.`, r`Entre: $\frac{\mu_0i}{2\pi r}$; fora: $i_{env}=0$.`], r`$\frac{\mu_0i}{2\pi r}$ entre e zero fora`, {
        takeaway: r`Coaxial blinda: campo confinado entre os condutores.`,
      }),
      exm(r`Fio com $J=J_0\frac rR$. Campo dentro.`, r`$i_{env}=\int_0^rJ2\pi r'dr'$.`, [r`$J$ variável: some anéis.`, r`$i_{env}=\frac{2\pi J_0r^3}{3R}$; $B2\pi r=\mu_0i_{env}$.`], r`$B=\frac{\mu_0J_0r^2}{3R}$`, {
        takeaway: r`$J$ variável: $i_{env}=\int J\,dA$.`,
      }),
      exm(r`Placa infinita com densidade de corrente superficial $K$ (A/m). Campo?`, r`Retângulo amperiano atravessando a placa.`, [r`Retângulo de largura $L$ furando a placa: os dois lados paralelos à placa contribuem; os outros são perpendiculares a $B$.`, r`$2BL=\mu_0KL$.`], r`$B=\mu_0K/2$, dos dois lados (sentidos opostos)`, {
        takeaway: r`Análogo ao plano carregado: campo uniforme $\mu_0K/2$.`,
      }),
      exm(r`Prove com Ampère que o campo fora de um solenoide ideal é zero.`, r`Retângulo fora: sem corrente envolvida e campo que deve ir a zero longe.`, [r`Um retângulo totalmente fora mostra que $B$ é igual a qualquer distância; como vai a zero no infinito, é zero.`], r`$B_{fora}$ constante e nulo no infinito, logo zero`, {
        takeaway: r`Retângulo metade dentro, metade fora dá $B=\mu_0ni$.`,
      }),
      exm(r`Fio cilíndrico com furo cilíndrico descentrado (corrente uniforme fora do furo). Campo no furo?`, r`Superposição: fio cheio menos o furo.`, [r`Fio cheio com $J$ mais um fio no furo com $-J$. Dentro de fio uniforme, $\vec B=\frac{\mu_0J}{2}\hat z\times\vec r$.`, r`$\vec B=\frac{\mu_0J}{2}\hat z\times\vec r-\frac{\mu_0J}{2}\hat z\times(\vec r-\vec a)$.`], r`$\vec B=\frac{\mu_0J}{2}\hat z\times\vec a$: uniforme`, {
        takeaway: r`Mesmo truque do furo em Gauss: superposição com sinal trocado.`,
      }),
    ],
    [
      exm(r`Corrente de deslocamento: carregando um capacitor de placas circulares com $i=1$ A. Corrente de deslocamento entre as placas?`, r`$i_d=\varepsilon_0\frac{d\Phi_E}{dt}$.`, [r`$\Phi_E=\frac{Q}{\varepsilon_0}$ entre as placas, então $i_d=\frac{dQ}{dt}=i$.`, r`Igual à corrente nos fios.`], r`$1$ A`, {
        takeaway: r`A corrente de deslocamento "continua" a corrente através do capacitor.`,
      }),
      exm(r`Campo magnético entre as placas circulares (raio $R$) a $r<R$ do centro.`, r`$i_d$ envolvida proporcional à área.`, [r`Curva de raio $r$ envolve a fração $\frac{r^2}{R^2}$ de $i_d$.`, r`$B2\pi r=\mu_0i\frac{r^2}{R^2}$.`], r`$B=\frac{\mu_0ir}{2\pi R^2}$`, {
        takeaway: r`Mesmo formato do fio grosso por dentro.`,
      }),
      exm(r`Por que Maxwell precisou acrescentar a corrente de deslocamento?`, r`Ampère com superfícies diferentes.`, [r`Uma superfície pelo fio e outra entre as placas, com a mesma borda, davam correntes diferentes.`], r`Para a lei de Ampère valer com campos variáveis (conservação da carga)`, {
        takeaway: r`Campo elétrico variável cria campo magnético.`,
      }),
      exm(r`Solenoide finito de comprimento $L$ e raio $R$: campo no centro do eixo.`, r`Some espiras: $B=\frac{\mu_0ni}{2}(\cos\theta_1-\cos\theta_2)$.`, [r`No centro, $\cos\theta=\pm\frac{L/2}{\sqrt{R^2+L^2/4}}$.`, r`A diferença dá o dobro do valor.`], r`$B=\mu_0ni\frac{L}{\sqrt{L^2+4R^2}}$`, {
        takeaway: r`Com $L\gg R$, volta ao ideal $\mu_0ni$.`,
      }),
      exm(r`Campo na ponta de um solenoide longo.`, r`Metade de um infinito.`, [r`Na ponta, só há solenoide de um lado.`, r`Dois solenoides semi-infinitos juntos formam um infinito: cada um dá metade.`], r`$\mu_0ni/2$`, {
        takeaway: r`Na boca do solenoide, metade do campo interno.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f3FaradayLenz: Lesson = {
  slug: "lei-de-faraday-e-lei-de-lenz",
  title: "Lei de Faraday e Lei de Lenz",
  summary: "Fluxo magnético, fem induzida, sentido da corrente pela lei de Lenz, fem de movimento e geradores.",
  goals: [
    "Calcular fluxo magnético e fem induzida",
    "Achar o sentido da corrente pela lei de Lenz",
    "Calcular fem de movimento e funcionamento de geradores",
  ],
  sections: [
    {
      id: "faraday",
      title: "Fluxo que varia gera tensão (Lei de Faraday)",
      blocks: [
        {
          type: "text",
          text: r`Sabemos que correntes elétricas geram campos magnéticos. Faraday perguntou o oposto: **um campo magnético pode gerar corrente elétrica sem nenhuma bateria?** A resposta é sim — mas existe uma condição essencial: o fluxo magnético através do circuito precisa **variar no tempo**. Um ímã fortíssimo parado dentro de uma bobina gera zero tensão; basta mexer o ímã (ou girar a bobina) para a corrente aparecer.`,
        },
        {
          type: "formula",
          title: "Fluxo magnético e Lei de Faraday",
          text: r`$$\Phi_B = \int \vec B\cdot d\vec A \quad (\text{campo uniforme: }\Phi_B = BA\cos\theta), \qquad \varepsilon = -N\frac{d\Phi_B}{dt}$$ Unidade de fluxo: weber ($1\ \text{Wb} = 1\ \text{T}\cdot\text{m}^2$). Para variações médias em um intervalo $\Delta t$, usamos $|\varepsilon_{\text{média}}| = N\dfrac{|\Delta\Phi_B|}{\Delta t}$. Aqui, $N$ é o número de espiras, $A$ é a área de cada espira e $\theta$ é o ângulo entre $\vec B$ e o vetor **normal** $\hat n$ da espira.`,
        },
        {
          type: "list",
          items: [
            r`**1º jeito de variar $\Phi_B = BA\cos\theta$:** mudar o módulo do campo **$B$** (aproximar/afastar um ímã ou variar a corrente de um eletroímã).`,
            r`**2º jeito:** mudar a área **$A$** atravessada pelo campo (deslizar uma barra sobre trilhos ou esticar/deformar uma espira).`,
            r`**3º jeito:** mudar o ângulo **$\theta$** girando a espira dentro do campo (é assim que funcionam os geradores das usinas!).`,
          ],
        },
        {
          type: "warning",
          text: r`**Pegadinha clássica de ângulo:** em $\Phi_B = BA\cos\theta$, $\theta$ é o ângulo entre $\vec B$ e a **normal** da espira, **não** com o plano dela! Se o campo for perpendicular ao plano da espira, então $\vec B \parallel \hat n$ ($\theta = 0°$) e o fluxo é máximo ($\Phi_B = BA$). Se o campo for paralelo ao plano, $\theta = 90°$ e o fluxo é zero.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando a fem quando B varia no tempo",
          open: true,
          statement: r`Uma bobina de $N = 80$ espiras quadradas de lado $10\ \text{cm}$ está posicionada perpendicularmente a um campo magnético uniforme cuja intensidade varia no tempo segundo $B(t) = 0{,}4 - 0{,}1t^2$ (em teslas, com $t$ em segundos). Calcule o módulo da fem induzida em $t = 2\ \text{s}$.`,
          understand: r`A área $A$ e o ângulo ($\theta = 0°$) são fixos; só $B(t)$ muda com o tempo. Escrevemos $\Phi_B(t)$, derivamos em relação a $t$, avaliamos em $t = 2\ \text{s}$ e multiplicamos por $N$.`,
          steps: [
            r`**Calcule a área em $\text{m}^2$:** com lado $0{,}10\ \text{m}$, $A = (0{,}10)^2 = 0{,}01\ \text{m}^2$.`,
            r`**Monte o fluxo $\Phi_B(t)$** (como o campo é perpendicular ao plano da bobina, $\cos 0° = 1$): $$\Phi_B(t) = B(t)A = (0{,}4 - 0{,}1t^2)\cdot 0{,}01 = 0{,}004 - 0{,}001t^2\ \text{Wb}.$$`,
            r`**Derive o fluxo em $t$ e substitua $t = 2\ \text{s}$:** $$\frac{d\Phi_B}{dt} = -0{,}002t \implies \left.\frac{d\Phi_B}{dt}\right|_{t=2} = -0{,}004\ \text{Wb/s}.$$`,
            r`**Aplique a Lei de Faraday:** $$\varepsilon = -N\frac{d\Phi_B}{dt} = -80\cdot(-0{,}004) = 0{,}32\ \text{V}.$$`,
          ],
          answer: r`$0{,}32\ \text{V}$`,
          takeaway: r`Quando $B$, $A$ ou $\theta$ vêm como função do tempo, escreva $\Phi_B(t)$ completo antes de derivar.`,
        },
      ],
    },
    {
      id: "lenz",
      title: "Lei de Lenz: para onde vai a corrente?",
      blocks: [
        {
          type: "text",
          text: r`O sinal de menos na Lei de Faraday ($\varepsilon = -N\,d\Phi_B/dt$) ganhou nome próprio: **Lei de Lenz**. Ele diz que a corrente induzida sempre cria um campo magnético próprio ($\vec B_{\text{ind}}$) que **se opõe à variação do fluxo** que a originou. A natureza resiste à mudança de fluxo.`,
        },
        {
          type: "recipe",
          title: "Receita em 4 passos para achar o sentido da corrente induzida",
          steps: [
            r`**Olhe o campo externo ($\vec B_{\text{ext}}$):** para onde aponta o campo que atravessa a espira (entrando $\otimes$, saindo $\odot$, para a direita, etc.)?`,
            r`**Analise a variação do fluxo:** o fluxo através da espira está **aumentando** ou **diminuindo**?`,
            r`**Escolha o sentido de $\vec B_{\text{ind}}$:** se o fluxo está **aumentando**, $\vec B_{\text{ind}}$ aponta **contra** $\vec B_{\text{ext}}$ (tenta barrar o aumento). Se está **diminuindo**, $\vec B_{\text{ind}}$ aponta **a favor** de $\vec B_{\text{ext}}$ (tenta repor o que está sumindo).`,
            r`**Use a mão direita:** aponte o **polegar** no sentido de $\vec B_{\text{ind}}$; seus **dedos curvados** dão o sentido da corrente induzida na espira.`,
          ],
        },
        {
          type: "compare",
          title: "Fluxo aumentando vs. Fluxo diminuindo",
          left: {
            label: "Fluxo aumentando (ímã chegando / B subindo)",
            tone: "neutral",
            items: [
              r`$\vec B_{\text{ind}}$ aponta **oposto** a $\vec B_{\text{ext}}$.`,
              r`Se um polo norte se aproxima, a espira cria um polo norte voltado para ele: **repele quem chega**.`,
            ],
          },
          right: {
            label: "Fluxo diminuindo (ímã saindo / B caindo)",
            tone: "neutral",
            items: [
              r`$\vec B_{\text{ind}}$ aponta **no mesmo sentido** de $\vec B_{\text{ext}}$.`,
              r`Se um polo norte se afasta, a espira cria um polo sul voltado para ele: **puxa quem vai embora**.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** o campo induzido **não** é sempre oposto ao campo do ímã — ele se opõe à **variação**! Se o fluxo diminui, o campo induzido aponta **a favor** do campo externo para tentar mantê-lo constante. Se não fosse assim, ao afastar um ímã a espira o empurraria ainda mais rápido e criaríamos energia do nada!`,
        },
        {
          type: "checkpoint",
          question: r`Uma espira circular está no plano da página, atravessada por um campo magnético externo que aponta **entrando na página** ($\otimes$). Se a intensidade desse campo começar a **diminuir**, qual será o sentido do campo induzido e da corrente?`,
          options: [
            {
              label: r`Campo induzido saindo ($\odot$) e corrente anti-horária`,
              feedback: r`Campo induzido oposto ($\odot$) aconteceria se o fluxo estivesse **aumentando**. Como ele está diminuindo, a espira tenta reforçar o campo existente.`,
            },
            {
              label: r`Campo induzido entrando ($\otimes$) e corrente horária`,
              correct: true,
              feedback: r`Perfeito! Fluxo entrando diminuindo $\implies$ $\vec B_{\text{ind}}$ entra ($\otimes$) para compensar a perda. Polegar entrando na página faz os dedos girarem no sentido **horário**.`,
            },
            {
              label: r`Não há corrente induzida porque o campo está diminuindo`,
              feedback: r`Qualquer variação de fluxo (para cima ou para baixo) gera fem induzida!`,
            },
          ],
        },
      ],
    },
    {
      id: "movimento",
      title: "Fem de movimento e geradores",
      blocks: [
        {
          type: "text",
          text: r`Quando uma barra condutora de comprimento $L$ desliza com velocidade $v$ sobre trilhos num campo perpendicular $B$, a área do circuito cresce a uma taxa $Lv$ por segundo — e a Lei de Faraday dá na hora a fem induzida. O mesmo raciocínio para uma bobina girando à frequência angular $\omega = 2\pi f$ produz a tensão senoidal alternada dos geradores.`,
        },
        {
          type: "formula",
          title: "Fem de movimento e gerador",
          text: r`$$\varepsilon = BLv \ \text{(barra deslizando perpendicularmente a }\vec B\text{)}, \qquad \varepsilon(t) = NBA\omega\sin(\omega t) \ \text{(bobina girando a }\omega = 2\pi f\text{)}$$`,
        },
        {
          type: "intuition",
          title: "Freio magnético e conservação de energia",
          text: r`Se os trilhos fecham um circuito com resistência $R$, circula uma corrente $i = \frac{\varepsilon}{R} = \frac{BLv}{R}$. Essa corrente na barra sofre uma força magnética $F = iLB = \frac{B^2L^2v}{R}$ que **freia** o movimento (Lenz em ação!). Para manter a barra andando com velocidade constante, alguém precisa empurrá-la com essa força $F$ — e o trabalho mecânico por segundo ($Fv$) vira exatamente a potência térmica ($i^2R$) no resistor.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Barra deslizando sobre trilhos",
          open: true,
          statement: r`Uma barra condutora de $L = 0{,}5\ \text{m}$ desliza a $v = 4\ \text{m/s}$ sobre trilhos horizontais sem atrito num campo magnético vertical $B = 0{,}2\ \text{T}$, fechando um circuito de resistência total $R = 2\ \Omega$. Determine a fem induzida, a corrente, a força necessária para manter a velocidade constante e confira a conservação de energia.`,
          understand: r`Seguimos a cadeia física: movimento gera fem ($\varepsilon = BLv$) $\to$ fem gera corrente ($i = \varepsilon/R$) $\to$ corrente em campo gera força de freio ($F = iLB$).`,
          steps: [
            r`**Calcule a fem induzida:** $$\varepsilon = BLv = 0{,}2\cdot 0{,}5\cdot 4 = 0{,}4\ \text{V}.$$`,
            r`**Calcule a corrente no circuito:** $$i = \frac{\varepsilon}{R} = \frac{0{,}4}{2} = 0{,}2\ \text{A}.$$`,
            r`**Calcule a força de freio (e a força externa para manter $v$ constante):** $$F = iLB = 0{,}2\cdot 0{,}5\cdot 0{,}2 = 0{,}02\ \text{N}.$$`,
            r`**Confira as potências:** potência mecânica fornecida $P_{\text{mec}} = Fv = 0{,}02\cdot 4 = 0{,}08\ \text{W}$; potência dissipada no resistor $P_{\text{el}} = i^2R = (0{,}2)^2\cdot 2 = 0{,}08\ \text{W}$. Batem exatamente!`,
          ],
          answer: r`$\varepsilon = 0{,}4\ \text{V}$, $i = 0{,}2\ \text{A}$, $F = 0{,}02\ \text{N}$`,
          pitfalls: [
            r`No gerador $\varepsilon_{\max} = NBA\omega$, usar a frequência $f$ (em Hz) direto no lugar de $\omega = 2\pi f$ (em rad/s).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Num gerador elétrico, a fem máxima é $\varepsilon_{\max} = NBA\omega$. Se dobrarmos a frequência de rotação da bobina mantendo todo o resto igual, o que acontece com $\varepsilon_{\max}$?`,
          options: [
            {
              label: r`Permanece igual`,
              feedback: r`Girando mais rápido, o fluxo varia mais depressa ($d\Phi_B/dt$ aumenta), logo a fem induzida também aumenta.`,
            },
            {
              label: r`Dobra`,
              correct: true,
              feedback: r`Exato! Como $\omega = 2\pi f$, dobrar $f$ dobra $\omega$ e, portanto, dobra $\varepsilon_{\max}$.`,
            },
            {
              label: r`Quadruplica`,
              feedback: r`A dependência com $\omega$ é linear ($\varepsilon_{\max} \propto \omega$), não quadrática.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$B=0{,}5$ T perpendicular a $0{,}1$ m². Fluxo?`, r`$BA$.`, [r`Campo perpendicular à espira = paralelo à normal: $\cos0°=1$.`, r`$\Phi=0{,}5\cdot0{,}1=0{,}05$.`], r`$0{,}05$ Wb`, {
        takeaway: r`$\Phi=BA\cos\theta$.`,
      }),
      exm(r`Fluxo cai de $0{,}05$ a $0$ Wb em $0{,}1$ s numa espira. Fem?`, r`$\Delta\Phi/\Delta t$.`, [r`$|\varepsilon|=\frac{0{,}05}{0{,}1}$.`, r`$0{,}5$.`], r`$0{,}5$ V`, {
        takeaway: r`Fem média $=|\Delta\Phi|/\Delta t$.`,
      }),
      exm(r`Mesma variação numa bobina de $100$ espiras.`, r`Vezes $N$.`, [r`$100\cdot0{,}5$.`, r`$50$.`], r`$50$ V`, {
        takeaway: r`Bobina: fem de uma espira vezes $N$.`,
      }),
      exm(r`Ímã parado dentro de uma bobina: há corrente induzida?`, r`Fluxo varia?`, [r`Há campo e há fluxo, mas ele é constante.`, r`Não varia.`], r`Não`, {
        pitfalls: [r`Achar que basta ter campo: só a **variação** do fluxo induz.`],
        takeaway: r`Sem variação de fluxo, sem fem.`,
      }),
      exm(r`Barra de $1$ m a $2$ m/s em $0{,}3$ T. Fem?`, r`$BLv$.`, [r`$\varepsilon=0{,}3\cdot1\cdot2$.`, r`$0{,}6$.`], r`$0{,}6$ V`, {
        takeaway: r`Fem de movimento: $BLv$.`,
      }),
    ],
    [
      exm(r`Polo norte de um ímã se aproxima de uma espira (vista do lado do ímã). Sentido da corrente?`, r`Lenz: a espira cria um norte voltado para o ímã.`, [r`Fluxo aumentando: a espira cria campo contrário, isto é, um polo norte virado para o ímã (para repeli-lo).`, r`Campo saindo da espira em direção a quem olha: pela mão direita, a corrente gira no sentido anti-horário.`, r`Norte voltado para quem olha: anti-horário.`], r`Anti-horário (visto do ímã)`, {
        takeaway: r`A espira sempre "repele quem chega" e "puxa quem sai".`,
      }),
      exm(r`Gerador: $200$ espiras de $0{,}01$ m² a $60$ Hz em $0{,}5$ T. Fem máxima?`, r`$NBA\omega$.`, [r`$\omega=2\pi\cdot60\approx377$ rad/s.`, r`$200\cdot0{,}5\cdot0{,}01\cdot377$.`], r`$\approx377$ V`, {
        pitfalls: [r`Usar $f=60$ no lugar de $\omega$.`],
        takeaway: r`Gerador: $\varepsilon_{\max}=NBA\omega$, com $\omega=2\pi f$.`,
      }),
      exm(r`$B(t)=0{,}1t^2$ T numa espira de $0{,}2$ m². Fem em $t=3$ s.`, r`$A\frac{dB}{dt}$.`, [r`$\frac{dB}{dt}=0{,}2t$.`, r`$0{,}2\cdot0{,}2t$.`, r`Em $t=3$: $0{,}04\cdot3$.`], r`$0{,}12$ V`, {
        takeaway: r`Fem instantânea: derive o fluxo.`,
      }),
      exm(r`Espira de $0{,}04$ m² girada de perpendicular a paralela a $B=0{,}5$ T em $0{,}01$ s. Fem média?`, r`$\Delta\Phi=0{,}02$.`, [r`Perpendicular ao campo: fluxo $BA=0{,}02$ Wb. Paralela: fluxo zero.`, r`$\frac{0{,}02}{0{,}01}$.`], r`$2$ V`, {
        takeaway: r`Espira paralela ao campo: fluxo zero.`,
      }),
      exm(r`Por que um ímã cai devagar dentro de um tubo de cobre?`, r`Correntes induzidas (de Foucault).`, [r`O ímã induz correntes no tubo que criam campos que se opõem à queda.`, r`Acima do ímã, o tubo o puxa; abaixo, o repele.`], r`Correntes induzidas freiam o ímã (Lenz)`, {
        takeaway: r`Correntes de Foucault sempre freiam o movimento.`,
      }),
    ],
    [
      exm(r`Barra de massa $m$ desliza sem atrito sobre trilhos horizontais (resistência $R$, campo $B$, largura $L$) com velocidade inicial $v_0$. Ache $v(t)$.`, r`$F=-\frac{B^2L^2}{R}v$.`, [r`$\varepsilon=BLv$, $i=\frac{BLv}{R}$, força de freio $iLB=\frac{B^2L^2v}{R}$.`, r`$m\dot v=-\frac{B^2L^2}Rv$.`], r`$v=v_0e^{-B^2L^2t/(mR)}$`, {
        takeaway: r`Força proporcional à velocidade ⟹ decaimento exponencial.`,
      }),
      exm(r`Distância total percorrida pela barra até parar.`, r`Integre $v$.`, [r`Com $\tau=\frac{mR}{B^2L^2}$:`, r`$\int_0^\infty v_0e^{-t/\tau}dt=v_0\tau$.`], r`$\frac{mRv_0}{B^2L^2}$`, {
        takeaway: r`Leva tempo infinito, mas percorre distância finita.`,
      }),
      exm(r`Barra cai na vertical sobre trilhos num campo horizontal. Velocidade terminal?`, r`$mg=\frac{B^2L^2v}{R}$.`, [r`Força magnética iguala o peso.`, r`$v=\frac{mgR}{B^2L^2}$.`], r`$v_t=\frac{mgR}{B^2L^2}$`, {
        takeaway: r`Freio magnético gera velocidade terminal, como a resistência do ar.`,
      }),
      exm(r`Disco de raio $R$ girando a $\omega$ num campo axial $B$ (disco de Faraday). Fem entre centro e borda?`, r`$d\varepsilon=Bv\,dr=B\omega r\,dr$.`, [r`Cada pedaço radial é uma "barra" com velocidade $\omega r$.`, r`$\int_0^RB\omega r\,dr$.`], r`$\frac12B\omega R^2$`, {
        takeaway: r`Velocidade variando ao longo da barra: integre $Bv\,dr$.`,
      }),
      exm(r`Espira retangular de $a\times b$ se afasta a $v$ de um fio longo com $i$ (lados $a$ paralelos ao fio, lado próximo a $x$). Fem?`, r`$\Phi=\frac{\mu_0ia}{2\pi}\ln\frac{x+b}{x}$.`, [r`O campo do fio varia com a distância: integre faixas de largura $dr$ entre $x$ e $x+b$.`, r`$\varepsilon=-\frac{d\Phi}{dt}$ com $\dot x=v$.`], r`$\varepsilon=\frac{\mu_0iav}{2\pi}\frac{b}{x(x+b)}$`, {
        takeaway: r`Campo não uniforme: calcule $\Phi(x)$ e derive com a regra da cadeia.`,
      }),
    ],
    [
      exm(r`Campo elétrico induzido dentro de um solenoide de raio $R$ com $\frac{dB}{dt}$ constante, a $r<R$.`, r`$\oint\vec E\cdot d\vec l=-\frac{d\Phi}{dt}$.`, [r`Por simetria, $E$ é tangente a círculos e constante neles.`, r`$E2\pi r=\pi r^2\frac{dB}{dt}$.`], r`$E=\frac r2\frac{dB}{dt}$`, {
        takeaway: r`Campo magnético variável cria campo elétrico (em círculos).`,
      }),
      exm(r`Por que esse campo induzido não é conservativo?`, r`Circulação.`, [r`Sua circulação numa curva fechada não é zero: não existe potencial elétrico para ele.`], r`Tem circulação não nula`, {
        takeaway: r`Campo induzido: não dá para definir $V$.`,
      }),
      exm(r`Mostre que a potência mecânica para mover a barra é igual à dissipada no resistor.`, r`$Fv$ contra $\frac{\varepsilon^2}{R}$.`, [r`$F=iLB=\frac{B^2L^2v}{R}$; $Fv=\frac{B^2L^2v^2}{R}=\frac{\varepsilon^2}{R}$.`], r`São iguais: a energia se conserva`, {
        takeaway: r`Lenz é a conservação de energia disfarçada.`,
      }),
      exm(r`Freio magnético de trens e montanhas-russas: princípio.`, r`Correntes de Foucault.`, [r`Placas condutoras passam por ímãs; as correntes induzidas geram forças contrárias ao movimento, proporcionais à velocidade.`], r`Correntes de Foucault que se opõem ao movimento`, {
        takeaway: r`Freio sem contato: não desgasta.`,
      }),
      exm(r`Uma espira supercondutora ($R=0$) é aproximada de um ímã. O que acontece com o fluxo dentro dela?`, r`$\varepsilon=Li'$ sem resistência.`, [r`Qualquer variação de fluxo seria compensada pela corrente induzida: o fluxo fica constante.`], r`Permanece constante (o fluxo fica "congelado")`, {
        takeaway: r`Sem resistência, Lenz é perfeito.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f3Inducao: Lesson = {
  slug: "inducao",
  title: "Indução",
  summary: "Indutância própria e mútua, energia magnética, circuitos RL, LC e transformadores.",
  goals: [
    "Calcular indutâncias de solenoides e a fem autoinduzida",
    "Resolver circuitos RL",
    "Calcular energia magnética e oscilações LC",
  ],
  sections: [
    {
      id: "indutancia",
      title: "Indutância: a \"inércia\" da corrente",
      blocks: [
        {
          type: "text",
          text: r`Uma bobina percorrida por corrente cria um campo magnético que atravessa **as espiras dela mesma**. Se você tentar aumentar ou diminuir essa corrente, o fluxo magnético dentro da bobina muda — e, por Faraday e Lenz, nasce uma fem **autoinduzida** que se opõe exatamente a essa mudança.`,
        },
        {
          type: "intuition",
          title: "Inércia elétrica",
          text: r`O indutor funciona como a massa na mecânica: um bloco pesado não impede que você o mova a velocidade constante, mas resiste fortemente se você tentar acelerá-lo ou pará-lo de repente. Da mesma forma, o indutor não impede a corrente de passar; ele só impede que a corrente **mude** de forma brusca (por isso abrir de repente um circuito com bobina gera faíscas).`,
        },
        {
          type: "formula",
          title: "Indutância própria, fem autoinduzida e indutância mútua",
          text: r`$$L = \frac{N\Phi_B}{i}, \qquad \varepsilon_L = -L\frac{di}{dt}, \qquad L_{\text{solenoide}} = \mu_0 n^2 A\ell = \frac{\mu_0 N^2 A}{\ell}, \qquad \varepsilon_2 = -M\frac{di_1}{dt}$$ Unidade de indutância: henry ($1\ \text{H} = 1\ \text{V}\cdot\text{s/A}$). Aqui $N$ é o número de espiras, $\Phi_B$ é o fluxo por espira, $n = N/\ell$ é espiras por metro, $A$ é a área da seção, $\ell$ é o comprimento e $M$ é a **indutância mútua** entre duas bobinas acopladas (princípio do transformador).`,
        },
        {
          type: "recipe",
          title: "Como achar a indutância L de qualquer geometria",
          steps: [
            r`Suponha uma corrente $i$ passando pelo condutor.`,
            r`Calcule o campo magnético $\vec B$ criado por $i$ (por Ampère ou Biot-Savart).`,
            r`Calcule o fluxo $\Phi_B = \int\vec B\cdot d\vec A$ através de uma espira.`,
            r`Divida $N\Phi_B$ por $i$: a corrente $i$ sempre se cancela, mostrando que $L$ depende apenas da **geometria** (e do material do núcleo).`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** corrente **constante** no indutor ($\frac{di}{dt} = 0$) significa fem autoinduzida **zero**, mesmo que a corrente seja enorme! Por isso, em corrente contínua depois que o circuito se estabiliza, o indutor ideal age como um simples **fio** ($\Delta V = 0$).`,
        },
        {
          type: "checkpoint",
          question: r`Se dobrarmos o número de espiras $N$ de um solenoide mantendo o mesmo comprimento $\ell$ e a mesma área $A$, o que acontece com sua indutância $L$?`,
          options: [
            {
              label: r`Dobra ($2L$)`,
              feedback: r`Ao dobrar $N$, você dobra o campo $B$ **e** dobra o número de espiras que captam o fluxo: o efeito aparece ao quadrado!`,
            },
            {
              label: r`Quadruplica ($4L$)`,
              correct: true,
              feedback: r`Exato! Como $L_{\text{solenoide}} = \mu_0 N^2 A/\ell$, temos $L \propto N^2$: dobrar $N$ multiplica $L$ por $2^2 = 4$.`,
            },
            {
              label: r`Cai pela metade ($L/2$)`,
              feedback: r`Mais espiras concentram mais fluxo por ampère, aumentando (não diminuindo) a indutância.`,
            },
          ],
        },
      ],
    },
    {
      id: "energia",
      title: "Energia magnética, circuitos RL/LC e transformadores",
      blocks: [
        {
          type: "text",
          text: r`Para fazer a corrente subir num indutor vencendo sua fem contrária, a bateria precisa realizar trabalho. Essa energia não é perdida como calor: ela fica **armazenada no campo magnético** dentro do indutor, pronta para ser devolvida ao circuito quando a corrente cair.`,
        },
        {
          type: "formula",
          title: "Energia magnética e densidade de energia",
          text: r`$$U_B = \frac{1}{2}Li^2, \qquad u_B = \frac{B^2}{2\mu_0}$$ Compare com o capacitor ($U_E = \frac{1}{2}CV^2$, $u_E = \frac{1}{2}\varepsilon_0 E^2$) e com a energia cinética ($\frac{1}{2}mv^2$).`,
        },
        {
          type: "formula",
          title: "Circuitos RL, LC e transformador ideal",
          text: r`$$\text{RL (ligando): } i(t) = \frac{\varepsilon}{R}\left(1 - e^{-t/\tau}\right),\ \tau = \frac{L}{R} \qquad\Big|\qquad \text{LC: } \omega = \frac{1}{\sqrt{LC}}$$ $$\text{Transformador ideal: } \frac{V_2}{V_1} = \frac{N_2}{N_1}, \qquad V_1 i_1 = V_2 i_2$$`,
        },
        {
          type: "compare",
          title: "Capacitor (RC) vs. Indutor (RL) ao ligar uma bateria",
          left: {
            label: "Circuito RC (capacitor inicialmente descarregado)",
            tone: "neutral",
            items: [
              r`Em $t = 0^+$: age como **fio** ($V_C = 0$, corrente máxima $\varepsilon/R$).`,
              r`Em $t \to \infty$: age como **circuito aberto** ($i = 0$, $V_C = \varepsilon$).`,
              r`Constante de tempo: $\tau = RC$.`,
            ],
          },
          right: {
            label: "Circuito RL (indutor inicialmente sem corrente)",
            tone: "neutral",
            items: [
              r`Em $t = 0^+$: age como **circuito aberto** ($i = 0$, toda a tensão $\varepsilon$ no indutor).`,
              r`Em $t \to \infty$: age como **fio** ($V_L = 0$, corrente máxima $\varepsilon/R$).`,
              r`Constante de tempo: $\tau = L/R$.`,
            ],
          },
        },
        {
          type: "intuition",
          title: "O circuito LC é um sistema massa-mola elétrico",
          text: r`Num circuito LC sem resistência, a energia oscila sem parar entre o capacitor ($\frac{q^2}{2C}$) e o indutor ($\frac{1}{2}Li^2$). É exatamente igual a um bloco preso numa mola: a carga $q$ faz o papel da posição $x$, a corrente $i = \dot q$ faz o papel da velocidade $v$, $L$ faz o papel da massa $m$ e $1/C$ faz o papel da constante da mola $k$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Circuito RL",
          open: true,
          statement: r`Um indutor de $L = 0{,}5\ \text{H}$ e um resistor de $R = 10\ \Omega$ são ligados em série a uma bateria ideal de $\varepsilon = 20\ \text{V}$. Calcule: (a) a constante de tempo $\tau$, (b) a corrente no regime final, (c) a corrente após um tempo $t = \tau$ e (d) a energia magnética final armazenada.`,
          understand: r`No circuito RL ligado à bateria, a corrente cresce exponencialmente de $0$ até o valor de regime $\varepsilon/R$ com constante de tempo $\tau = L/R$.`,
          steps: [
            r`**Constante de tempo $\tau = L/R$:** $$\tau = \frac{0{,}5}{10} = 0{,}05\ \text{s} = 50\ \text{ms}.$$`,
            r`**Corrente final ($t \to \infty$, indutor vira fio):** $$i_f = \frac{\varepsilon}{R} = \frac{20}{10} = 2\ \text{A}.$$`,
            r`**Corrente em $t = \tau$:** $$i(\tau) = i_f\left(1 - e^{-1}\right) \approx 2\cdot(1 - 0{,}368) = 2\cdot 0{,}632 \approx 1{,}26\ \text{A}.$$`,
            r`**Energia magnética final:** $$U_B = \frac{1}{2}Li_f^2 = \frac{1}{2}\cdot 0{,}5\cdot 2^2 = 1\ \text{J}.$$`,
          ],
          answer: r`$\tau = 50\ \text{ms}$, $i_f = 2\ \text{A}$, $i(\tau) \approx 1{,}26\ \text{A}$, $U_B = 1\ \text{J}$`,
          pitfalls: [
            r`Multiplicar $L\cdot R$ por analogia errada com $\tau = RC$: no circuito RL é **divisão**, $\tau = L/R$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Conservação de energia no circuito LC",
          open: true,
          statement: r`Um capacitor de $C = 100\ \mu\text{F}$ carregado com $V_0 = 12\ \text{V}$ é ligado a um indutor de $L = 10\ \text{mH}$. Calcule a frequência angular $\omega$ da oscilação e a corrente máxima $I_{\max}$ no circuito.`,
          understand: r`A corrente é máxima no instante em que o capacitor descarregou totalmente ($q = 0$) e toda a energia inicial $\frac{1}{2}CV_0^2$ foi transferida para o campo magnético do indutor ($\frac{1}{2}LI_{\max}^2$).`,
          steps: [
            r`**Converta para o SI:** $C = 100\times 10^{-6} = 10^{-4}\ \text{F}$ e $L = 10\times 10^{-3} = 10^{-2}\ \text{H}$.`,
            r`**Calcule $\omega = \dfrac{1}{\sqrt{LC}}$:** $$LC = 10^{-2}\cdot 10^{-4} = 10^{-6}\ \text{s}^2 \implies \omega = \frac{1}{\sqrt{10^{-6}}} = 1000\ \text{rad/s}.$$`,
            r`**Iguale as energias máximas $\dfrac{1}{2}CV_0^2 = \dfrac{1}{2}LI_{\max}^2$:** $$I_{\max} = V_0\sqrt{\frac{C}{L}} = 12\sqrt{\frac{10^{-4}}{10^{-2}}} = 12\sqrt{10^{-2}} = 12\cdot 0{,}1 = 1{,}2\ \text{A}.$$`,
          ],
          answer: r`$\omega = 1000\ \text{rad/s}$ e $I_{\max} = 1{,}2\ \text{A}$`,
        },
        {
          type: "checkpoint",
          question: r`Num circuito RL com bateria de fem $\varepsilon$, no instante logo após fechar a chave ($t = 0^+$), quanto valem a corrente $i$ e a tensão $V_L$ nos terminais do indutor?`,
          options: [
            {
              label: r`$i = \varepsilon/R$ e $V_L = 0$`,
              feedback: r`Isso acontece no **final** ($t \to \infty$), quando a corrente estabiliza. Em $t = 0^+$, o indutor barra a subida instantânea da corrente.`,
            },
            {
              label: r`$i = 0$ e $V_L = \varepsilon$`,
              correct: true,
              feedback: r`Correto! Em $t = 0^+$ a corrente ainda é zero (não há salto brusco em $i$), então não há queda no resistor ($iR = 0$) e toda a tensão da bateria aparece no indutor.`,
            },
            {
              label: r`$i = 0$ e $V_L = 0$`,
              feedback: r`Pela lei das malhas, $\varepsilon = iR + V_L$. Se $i = 0$, então $V_L$ precisa equilibrar toda a bateria ($\varepsilon$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Indutor de $2$ H com corrente variando a $3$ A/s. Fem?`, r`$L\frac{di}{dt}$.`, [r`$|\varepsilon|=2\cdot3$.`, r`$6$.`], r`$6$ V`, {
        takeaway: r`$|\varepsilon|=L\,|di/dt|$.`,
      }),
      exm(r`Energia em $0{,}1$ H com $4$ A.`, r`$\frac12Li^2$.`, [r`$U=\frac12\cdot0{,}1\cdot16$.`, r`$0{,}8$.`], r`$0{,}8$ J`, {
        takeaway: r`$U=\frac12Li^2$, análogo a $\frac12mv^2$.`,
      }),
      exm(r`Constante de tempo de $L=2$ H e $R=4$ Ω.`, r`$L/R$.`, [r`$\tau=\frac24$.`, r`$0{,}5$.`], r`$0{,}5$ s`, {
        pitfalls: [r`Fazer $LR$ como no $RC$: no RL é $L/R$.`],
        takeaway: r`RL: $\tau=L/R$; RC: $\tau=RC$.`,
      }),
      exm(r`Frequência angular de $L=1$ mH e $C=1\,\mu$F.`, r`$1/\sqrt{LC}$.`, [r`$LC=10^{-3}\cdot10^{-6}=10^{-9}$.`, r`$\frac1{\sqrt{10^{-9}}}$.`], r`$\approx3{,}16\times10^4$ rad/s`, {
        takeaway: r`LC: $\omega=1/\sqrt{LC}$.`,
      }),
      exm(r`Unidade de indutância.`, r`Henry.`, [r`De $\varepsilon=L\frac{di}{dt}$: $L$ em volts por (ampère por segundo).`, r`H $=$ V·s/A.`], r`Henry (H)`, {
        takeaway: r`$1$ H: $1$ V quando a corrente varia $1$ A/s.`,
      }),
    ],
    [
      exm(r`Solenoide de $1000$ espiras, $20$ cm, área de $4$ cm². Indutância?`, r`$\mu_0N^2A/\ell$.`, [r`Com $n=N/\ell$: $\mu_0n^2A\ell=\mu_0N^2A/\ell$. Área: $4\times10^{-4}$ m².`, r`$\frac{4\pi\times10^{-7}\cdot10^6\cdot4\times10^{-4}}{0{,}2}$.`], r`$\approx2{,}5$ mH`, {
        takeaway: r`$L\propto N^2$: dobrar as espiras quadruplica $L$.`,
      }),
      exm(r`Circuito RL: fração da corrente final após $\tau$.`, r`$1-e^{-1}$.`, [r`$\frac{i}{i_f}=1-e^{-1}$.`, r`$0{,}632$.`], r`$63\%$`, {
        takeaway: r`Mesma regra do RC: $63\%$ em $1\tau$.`,
      }),
      exm(r`Densidade de energia num campo de $1$ T.`, r`$\frac{B^2}{2\mu_0}$.`, [r`$u=\frac{1^2}{2\cdot4\pi\times10^{-7}}$.`, r`$\frac{1}{2\cdot4\pi\times10^{-7}}$.`], r`$\approx4\times10^5$ J/m³`, {
        takeaway: r`Campos magnéticos guardam muito mais energia por volume que os elétricos usuais.`,
      }),
      exm(r`LC com $C=10\,\mu$F carregado a $10$ V e $L=10$ mH. Corrente máxima?`, r`$\frac12CV^2=\frac12Li^2$.`, [r`Corrente máxima quando toda a energia está no indutor.`, r`$i=V\sqrt{C/L}=10\sqrt{10^{-3}}$.`], r`$\approx0{,}32$ A`, {
        takeaway: r`No LC, a energia vai e volta entre $C$ e $L$.`,
      }),
      exm(r`Transformador com $100$ e $2000$ espiras; primário a $120$ V. Secundário?`, r`$\frac{V_2}{V_1}=\frac{N_2}{N_1}$.`, [r`Razão de espiras: $\frac{2000}{100}=20$.`, r`$120\cdot20$.`], r`$2400$ V`, {
        takeaway: r`Tensão proporcional ao número de espiras; corrente, inversamente.`,
      }),
    ],
    [
      exm(r`Indutância mútua de dois solenoides coaxiais (interno com $N_2$, área $A$; externo com $n_1$ espiras/m).`, r`Fluxo do externo no interno.`, [r`Campo do externo: $\mu_0n_1i_1$, atravessando cada espira do interno com área $A$.`, r`$M=\frac{N_2\Phi_{21}}{i_1}=\mu_0n_1N_2A$.`], r`$M=\mu_0n_1N_2A$`, {
        takeaway: r`$M$: fluxo numa bobina por corrente na outra.`,
      }),
      exm(r`Indutância por metro de um cabo coaxial (raios $a$ e $b$).`, r`Energia ou fluxo entre os condutores.`, [r`Campo entre os condutores: $\frac{\mu_0i}{2\pi r}$; fluxo numa faixa de comprimento $\ell$.`, r`$\Phi/\ell=\int_a^b\frac{\mu_0i}{2\pi r}dr$.`], r`$\frac{L}{\ell}=\frac{\mu_0}{2\pi}\ln\frac ba$`, {
        takeaway: r`Receita: suponha $i$, ache $B$, calcule $\Phi$, faça $N\Phi/i$.`,
      }),
      exm(r`RL desligado: indutor de $1$ H com $2$ A descarrega em $5$ Ω. Energia dissipada?`, r`Toda a energia do indutor.`, [r`A corrente cai a zero; toda a energia magnética vira calor.`, r`$\frac12\cdot1\cdot4$.`], r`$2$ J`, {
        takeaway: r`Não precisa integrar: use conservação de energia.`,
      }),
      exm(r`Por que abrir de repente um circuito com indutor causa faíscas?`, r`$L\frac{di}{dt}$ enorme.`, [r`A corrente tenta cair a zero quase instantaneamente: a fem induzida fica muito alta e ioniza o ar.`], r`A fem $L\,di/dt$ fica enorme`, {
        takeaway: r`Indutor não aceita mudança brusca de corrente.`,
      }),
      exm(r`LC: tempo para o capacitor passar de carga máxima a zero.`, r`Um quarto do período.`, [r`Período $T=2\pi\sqrt{LC}$; de máximo a zero é um quarto de ciclo.`, r`$\frac T4=\frac\pi2\sqrt{LC}$.`], r`$\frac\pi2\sqrt{LC}$`, {
        takeaway: r`Igual à mola: do extremo ao centro é $T/4$.`,
      }),
    ],
    [
      exm(r`Mostre que o LC é análogo ao massa-mola e identifique as correspondências.`, r`$L\ddot q+\frac qC=0$.`, [r`Malha: $L\frac{di}{dt}+\frac qC=0$ com $i=\dot q$.`, r`$m\ddot x+kx=0$.`], r`$L\leftrightarrow m$, $1/C\leftrightarrow k$, $q\leftrightarrow x$, $i\leftrightarrow v$`, {
        takeaway: r`Tudo que você sabe de MHS vale para o LC.`,
      }),
      exm(r`Circuito RLC série: condição para oscilar (subamortecido).`, r`Análogo ao oscilador amortecido.`, [r`$R$ faz o papel do atrito $b$.`, r`$L\ddot q+R\dot q+\frac qC=0$: $R<2\sqrt{L/C}$.`], r`$R<2\sqrt{L/C}$`, {
        takeaway: r`Pouca resistência: oscila decaindo; muita: decai sem oscilar.`,
      }),
      exm(r`Energia de um solenoide como $\frac{B^2}{2\mu_0}\cdot$volume: verifique.`, r`$L=\mu_0n^2A\ell$, $B=\mu_0ni$.`, [r`$\frac12\mu_0n^2A\ell i^2=\frac{(\mu_0ni)^2}{2\mu_0}A\ell$.`, r`$A\ell$ é o volume interno.`], r`Iguais`, {
        takeaway: r`A energia mora no campo.`,
      }),
      exm(r`Transformador ideal com carga $R$ no secundário: que resistência o primário "vê"?`, r`$V_2=\frac{N_2}{N_1}V_1$, $i_2=\frac{N_1}{N_2}i_1$.`, [r`$\frac{V_1}{i_1}=\frac{(N_1/N_2)V_2}{(N_2/N_1)i_2}$ e $\frac{V_2}{i_2}=R$.`, r`$R_{ef}=\frac{V_1}{i_1}=\left(\frac{N_1}{N_2}\right)^2R$.`], r`$(N_1/N_2)^2R$`, {
        takeaway: r`Transformador também "transforma" resistências, com o quadrado da razão.`,
      }),
      exm(r`Duas bobinas com $L_1$ e $L_2$ acopladas perfeitamente. Mostre que $M=\sqrt{L_1L_2}$.`, r`Mesmo fluxo por espira.`, [r`$L_1\propto N_1^2$, $L_2\propto N_2^2$, $M\propto N_1N_2$.`, r`Com a mesma constante de proporcionalidade, $M^2=L_1L_2$.`], r`$M=\sqrt{L_1L_2}$ (coeficiente de acoplamento $1$)`, {
        takeaway: r`Em geral $M=k\sqrt{L_1L_2}$, com $0\le k\le1$.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f3CircuitosCA: Lesson = {
  slug: "circuitos-ca",
  title: "Circuitos CA",
  summary: "Tensão alternada, reatâncias, circuito RLC série, impedância, ressonância e potência média.",
  goals: [
    "Calcular reatâncias e impedância",
    "Achar a corrente e a fase num RLC série",
    "Usar valores eficazes e calcular potência média",
  ],
  sections: [
    {
      id: "reatancias",
      title: "Reatâncias: resistência que depende da frequência",
      blocks: [
        {
          type: "text",
          text: r`Na tomada da sua casa, a tensão não é constante: ela oscila senoidalmente como $v(t) = V_{\max}\sin(\omega t)$ (corrente alternada, CA). Num resistor, tensão e corrente simplesmente sobem e descem juntas. Mas capacitores e indutores respondem à **rapidez da variação**, então criam uma oposição à corrente chamada **reatância** (também medida em ohms, $\Omega$) que muda conforme a frequência $\omega = 2\pi f$.`,
        },
        {
          type: "formula",
          title: "Reatância indutiva e reatância capacitiva",
          text: r`$$X_L = \omega L = 2\pi f L, \qquad X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C}$$ onde $f$ é a frequência (em Hz), $\omega = 2\pi f$ é a frequência angular (em rad/s), $L$ é a indutância (H) e $C$ é a capacitância (F).`,
        },
        {
          type: "compare",
          title: "Como cada elemento reage à frequência (e à fase)",
          left: {
            label: "Indutor (reatância indutiva)",
            tone: "neutral",
            items: [
              r`Em CC ($\omega = 0$): $X_L = 0$, age como **fio**.`,
              r`Em **alta frequência**: $X_L$ cresce e bloqueia a corrente.`,
              r`Fase: a tensão no indutor **adianta $90°$** da corrente.`,
            ],
          },
          right: {
            label: "Capacitor (reatância capacitiva)",
            tone: "neutral",
            items: [
              r`Em CC ($\omega = 0$): $X_C \to \infty$, **bloqueia** a corrente.`,
              r`Em **alta frequência**: $X_C$ cai e deixa o sinal passar fácil.`,
              r`Fase: a tensão no capacitor **atrasa $90°$** da corrente.`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** não some $R + X_L + X_C$ direto! Como as tensões no indutor ($+90°$) e no capacitor ($-90°$) estão defasadas de $180°$ entre si e ambas a $90°$ da tensão do resistor ($0°$), elas se somam como vetores (fasores): $X_L$ e $X_C$ se **subtraem**, e a diferença forma um triângulo retângulo com $R$.`,
        },
        {
          type: "checkpoint",
          question: r`Se dobrarmos a frequência $f$ da fonte de corrente alternada, o que acontece com as reatâncias $X_L$ e $X_C$?`,
          options: [
            {
              label: r`Ambas dobram`,
              feedback: r`Só $X_L = 2\pi f L$ é proporcional a $f$. O capacitor tem $f$ no denominador!`,
            },
            {
              label: r`$X_L$ dobra e $X_C$ cai pela metade`,
              correct: true,
              feedback: r`Isso! $X_L \propto \omega$ dobra, enquanto $X_C \propto 1/\omega$ cai à metade. Em frequências altas, o indutor bloqueia e o capacitor deixa passar.`,
            },
            {
              label: r`$X_L$ cai pela metade e $X_C$ dobra`,
              feedback: r`É o contrário: $X_L = \omega L$ cresce com a frequência e $X_C = 1/(\omega C)$ diminui.`,
            },
          ],
        },
      ],
    },
    {
      id: "rlc",
      title: "Circuito RLC série: impedância, fase e ressonância",
      blocks: [
        {
          type: "text",
          text: r`Num circuito **RLC série**, a mesma corrente $i(t)$ atravessa $R$, $L$ e $C$. Somando vetorialmente (por Pitágoras) as tensões defasadas, obtemos a **impedância $Z$** — que é a oposição total equivalente do circuito em ohms.`,
        },
        {
          type: "formula",
          title: "Impedância, ângulo de fase e ressonância",
          text: r`$$Z = \sqrt{R^2 + (X_L - X_C)^2}, \qquad I = \frac{V}{Z}, \qquad \tan\phi = \frac{X_L - X_C}{R}, \qquad \cos\phi = \frac{R}{Z}$$ Na **ressonância**, $X_L = X_C \iff \omega_0 = \dfrac{1}{\sqrt{LC}}$ (ou $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$).`,
        },
        {
          type: "recipe",
          title: "Roteiro em 5 passos para resolver qualquer RLC série",
          steps: [
            r`Ache $\omega = 2\pi f$ (na rede elétrica de $60\ \text{Hz}$, $\omega \approx 377\ \text{rad/s}$).`,
            r`Calcule $X_L = \omega L$ e $X_C = \dfrac{1}{\omega C}$ em ohms.`,
            r`Calcule a impedância por Pitágoras: $Z = \sqrt{R^2 + (X_L - X_C)^2}$.`,
            r`Ache a corrente $I = \dfrac{V}{Z}$ (use sempre eficaz com eficaz, ou pico com pico).`,
            r`Determine o fator de potência $\cos\phi = \dfrac{R}{Z}$ e analise o sinal de $X_L - X_C$: se $X_L > X_C$, o circuito é **indutivo** (corrente atrasada); se $X_C > X_L$, **capacitivo** (corrente adiantada).`,
          ],
        },
        {
          type: "intuition",
          title: "Por que a corrente dispara na ressonância?",
          text: r`Quando $X_L = X_C$, a tensão no indutor ($I X_L$) e a tensão no capacitor ($I X_C$) têm o mesmo tamanho, mas apontam em sentidos opostos ($180°$ de diferença) e **se cancelam por completo**. A fonte só "enxerga" o resistor ($Z = R$, o menor valor possível), então a corrente atinge seu máximo e fica em fase com a tensão ($\phi = 0$). É exatamente ajustando $C$ ou $L$ para entrar em ressonância que um rádio sintoniza uma estação específica.`,
        },
      ],
    },
    {
      id: "potencia",
      title: "Valores eficazes (rms) e potência média",
      blocks: [
        {
          type: "text",
          text: r`Como a corrente alternada vai para a frente e para trás o tempo todo, a média simples de $v(t)$ ou $i(t)$ em um ciclo completo é zero — mas um chuveiro ligado na tomada esquenta mesmo assim! O que mede o aquecimento e a transferência real de energia é a média do quadrado ($i^2R$). Por isso definimos o **valor eficaz (rms)**: o valor equivalente em corrente contínua que entregaria a mesma potência média num resistor.`,
        },
        {
          type: "formula",
          title: "Valores eficazes e potência média",
          text: r`$$V_{\text{ef}} = \frac{V_{\max}}{\sqrt{2}}, \qquad I_{\text{ef}} = \frac{I_{\max}}{\sqrt{2}}, \qquad P_m = V_{\text{ef}} I_{\text{ef}} \cos\phi = I_{\text{ef}}^2 R$$ onde $\cos\phi = R/Z$ é o **fator de potência**.`,
        },
        {
          type: "warning",
          text: r`**Atenção na tomada e na conta:** os "$127\ \text{V}$" e "$220\ \text{V}$" da rede já são valores **eficazes** (o pico é $\sqrt{2}$ vezes maior: $\approx 180\ \text{V}$ e $311\ \text{V}$). Além disso, **só o resistor consome potência média**: indutores e capacitores puros pegam energia da fonte em um quarto de ciclo e a devolvem integralmente no quarto seguinte.`,
        },
        {
          type: "example",
          title: "Exemplo guiado — RLC série completo",
          open: true,
          statement: r`Um circuito RLC série com $R = 40\ \Omega$, $X_L = 80\ \Omega$ e $X_C = 50\ \Omega$ é ligado a uma fonte de $V_{\text{ef}} = 100\ \text{V}$. Calcule a impedância $Z$, a corrente eficaz $I_{\text{ef}}$, o fator de potência $\cos\phi$, as tensões em cada componente ($V_R, V_L, V_C$) e a potência média $P_m$.`,
          understand: r`Como já temos $R, X_L$ e $X_C$ em ohms, vamos direto ao triângulo de impedâncias ($Z$), depois achamos a corrente pela Lei de Ohm em CA ($I = V/Z$) e conferimos a potência.`,
          steps: [
            r`**Calcule a impedância $Z$:** $$Z = \sqrt{R^2 + (X_L - X_C)^2} = \sqrt{40^2 + (80 - 50)^2} = \sqrt{1600 + 900} = \sqrt{2500} = 50\ \Omega.$$`,
            r`**Calcule a corrente eficaz:** $$I_{\text{ef}} = \frac{V_{\text{ef}}}{Z} = \frac{100}{50} = 2\ \text{A}.$$`,
            r`**Calcule o fator de potência:** $$\cos\phi = \frac{R}{Z} = \frac{40}{50} = 0{,}8\quad (\text{como } X_L > X_C,\text{ circuito indutivo}).$$`,
            r`**Tensões eficazes em cada elemento:** $V_R = I_{\text{ef}}R = 80\ \text{V}$, $V_L = I_{\text{ef}}X_L = 160\ \text{V}$ e $V_C = I_{\text{ef}}X_C = 100\ \text{V}$. Note que $80 + 160 + 100 \ne 100$, mas vetorialmente $\sqrt{80^2 + (160 - 100)^2} = \sqrt{80^2 + 60^2} = 100\ \text{V}$!`,
            r`**Calcule a potência média:** $$P_m = V_{\text{ef}} I_{\text{ef}}\cos\phi = 100\cdot 2\cdot 0{,}8 = 160\ \text{W}\qquad (\text{ou } I_{\text{ef}}^2 R = 2^2\cdot 40 = 160\ \text{W}).$$`,
          ],
          answer: r`$Z = 50\ \Omega$, $I_{\text{ef}} = 2\ \text{A}$, $\cos\phi = 0{,}8$, $P_m = 160\ \text{W}$`,
          takeaway: r`Num circuito RLC, a tensão num componente isolado ($V_L = 160\ \text{V}$) pode ser maior que a da própria fonte ($100\ \text{V}$), pois $V_L$ e $V_C$ se cancelam parcialmente.`,
        },
        {
          type: "checkpoint",
          question: r`Quando um circuito RLC série opera exatamente na ressonância ($X_L = X_C$), quanto vale o fator de potência $\cos\phi$?`,
          options: [
            {
              label: r`$0$`,
              feedback: r`$\cos\phi = 0$ ocorre em circuitos puramente reativos ($R = 0$). Na ressonância, o circuito age como puramente resistivo!`,
            },
            {
              label: r`$0{,}5$`,
              feedback: r`Com $X_L = X_C$, a impedância simplifica para $Z = \sqrt{R^2 + 0} = R$, logo $\cos\phi = R/Z = R/R$.`,
            },
            {
              label: r`$1$, pois $Z = R$ e tensão e corrente ficam em fase`,
              correct: true,
              feedback: r`Perfeito! Na ressonância as reatâncias se anulam, $Z = R$, $\phi = 0$ e $\cos\phi = 1$: toda a potência aparente $V_{\text{ef}}I_{\text{ef}}$ vira potência útil.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Tensão de pico da rede de $127$ V eficazes.`, r`$\sqrt2V_{ef}$.`, [r`$V_{max}=\sqrt2\cdot V_{ef}$.`, r`$127\cdot1{,}414$.`], r`$\approx180$ V`, {
        takeaway: r`Pico $=\sqrt2\times$ eficaz.`,
      }),
      exm(r`Reatância de $0{,}1$ H a $60$ Hz.`, r`$2\pi fL$.`, [r`$\omega=2\pi\cdot60\approx377$ rad/s.`, r`$377\cdot0{,}1$.`], r`$\approx37{,}7$ Ω`, {
        takeaway: r`Rede de $60$ Hz: $\omega\approx377$ rad/s.`,
      }),
      exm(r`Reatância de $100\,\mu$F a $60$ Hz.`, r`$\frac{1}{2\pi fC}$.`, [r`$\omega C=377\cdot10^{-4}$.`, r`$\frac{1}{377\cdot10^{-4}}$.`], r`$\approx26{,}5$ Ω`, {
        takeaway: r`$X_C=1/(\omega C)$.`,
      }),
      exm(r`Frequência dobra: o que acontece com $X_L$ e $X_C$?`, r`$\omega$ e $1/\omega$.`, [r`$X_L\propto\omega$; $X_C\propto\frac1\omega$.`, r`$X_L$ dobra; $X_C$ cai à metade.`], r`$X_L$ dobra e $X_C$ cai pela metade`, {
        takeaway: r`Alta frequência: indutor bloqueia, capacitor deixa passar.`,
      }),
      exm(r`Na ressonância, a impedância vale...`, r`$X_L=X_C$.`, [r`$X_L-X_C=0$, então $Z=\sqrt{R^2}$.`, r`$Z=R$.`], r`$R$`, {
        takeaway: r`Ressonância: as reatâncias se anulam.`,
      }),
    ],
    [
      exm(r`Frequência de ressonância de $L=10$ mH e $C=1\,\mu$F.`, r`$\frac{1}{2\pi\sqrt{LC}}$.`, [r`$\sqrt{LC}=\sqrt{10^{-8}}=10^{-4}$.`, r`$\frac{1}{2\pi\cdot10^{-4}}$.`], r`$\approx1{,}59$ kHz`, {
        pitfalls: [r`Esquecer o $2\pi$ e dar $\omega_0$ quando pedem $f_0$.`],
        takeaway: r`$f_0=\frac{1}{2\pi\sqrt{LC}}$.`,
      }),
      exm(r`$R=30$ Ω e $X_L=40$ Ω em série com $50$ V eficazes. Corrente e fator de potência?`, r`$Z=50$.`, [r`$Z=\sqrt{30^2+40^2}=50$ Ω (triângulo $3$-$4$-$5$).`, r`$I=1$ A; $\cos\phi=0{,}6$.`], r`$1$ A e $0{,}6$`, {
        takeaway: r`Fator de potência $=R/Z$.`,
      }),
      exm(r`Potência média no caso anterior.`, r`$I^2R$.`, [r`$P=1^2\cdot30$.`, r`$30$.`], r`$30$ W`, {
        takeaway: r`Confira: $VI\cos\phi=50\cdot1\cdot0{,}6=30$ W.`,
      }),
      exm(r`Capacitor puro em CA: potência média?`, r`$\cos90°$.`, [r`Defasagem de $90°$: o capacitor recebe e devolve a mesma energia a cada ciclo.`, r`Zero.`], r`Zero`, {
        takeaway: r`Só resistor consome potência média.`,
      }),
      exm(r`RLC na ressonância com $R=10$ Ω e $V_{ef}=120$ V. Corrente?`, r`$V/R$.`, [r`Na ressonância, $Z=R$.`, r`$\frac{120}{10}=12$.`], r`$12$ A`, {
        takeaway: r`Ressonância: corrente máxima $V/R$.`,
      }),
    ],
    [
      exm(r`Mesmo RLC ($L=0{,}1$ H) na ressonância: tensão eficaz no indutor, se $\omega_0=1000$ rad/s.`, r`$IX_L$.`, [r`$X_L=\omega_0L=1000\cdot0{,}1=100$ Ω.`, r`$12\cdot100$.`], r`$1200$ V (maior que a da fonte!)`, {
        understand: r`No capacitor também há $1200$ V, mas defasados $180°$: os dois se cancelam e a fonte só "vê" o resistor.`,
        takeaway: r`Na ressonância, $V_L$ e $V_C$ podem ser muito maiores que a fonte.`,
      }),
      exm(r`Fator $Q$ do circuito anterior.`, r`$Q=\frac{\omega_0L}{R}$.`, [r`$\omega_0L=100$ Ω.`, r`$\frac{100}{10}$.`], r`$10$`, {
        takeaway: r`$Q$ alto = ressonância estreita e forte.`,
      }),
      exm(r`Motor de $1000$ W com fator de potência $0{,}7$ em $220$ V. Corrente?`, r`$P=VI\cos\phi$.`, [r`$I=\frac{P}{V\cos\phi}$; $220\cdot0{,}7=154$.`, r`$\frac{1000}{154}$.`], r`$\approx6{,}5$ A`, {
        takeaway: r`Fator de potência baixo exige mais corrente para a mesma potência útil.`,
      }),
      exm(r`Que capacitância em paralelo leva esse fator para $1$ ($60$ Hz)?`, r`Potência reativa $Q=P\tan\phi$.`, [r`O capacitor deve fornecer a potência reativa que o motor consome.`, r`$\tan\phi=1{,}02$; $Q=1020$ var; $C=\frac{Q}{\omega V^2}=\frac{1020}{377\cdot48\,400}$.`], r`$\approx56\,\mu$F`, {
        takeaway: r`Correção do fator de potência: capacitor compensa a parte indutiva.`,
      }),
      exm(r`Filtro RC: em que frequência a tensão no capacitor é $\frac1{\sqrt2}$ da entrada ($R=1$ kΩ, $C=1\,\mu$F)?`, r`$X_C=R$.`, [r`Com $X_C=R$, $Z=R\sqrt2$ e $V_C=\frac{V}{\sqrt2}$.`, r`$\omega=\frac{1}{RC}=1000$ rad/s.`, r`$f=\frac{1000}{2\pi}$.`], r`$\approx159$ Hz (frequência de corte)`, {
        takeaway: r`Corte do filtro RC: $f=\frac{1}{2\pi RC}$.`,
      }),
    ],
    [
      exm(r`Mostre que a potência média num RLC é $\frac{V_{ef}^2R}{Z^2}$.`, r`$P=I_{ef}^2R$.`, [r`$I_{ef}=\frac{V_{ef}}{Z}$.`, r`Substituindo: $P=\frac{V_{ef}^2}{Z^2}R$.`], r`$P=V_{ef}^2R/Z^2$`, {
        takeaway: r`Máxima na ressonância, quando $Z=R$.`,
      }),
      exm(r`Use fasores: $R=3$ Ω e $X_L=4$ Ω em paralelo com $10$ V. Corrente total?`, r`Correntes defasadas $90°$.`, [r`Em paralelo, mesma tensão; mas as correntes estão a $90°$ e somam por Pitágoras.`, r`$I_R=\frac{10}3$, $I_L=\frac{10}4$; $\sqrt{11{,}1+6{,}25}$.`], r`$\approx4{,}17$ A`, {
        pitfalls: [r`Somar $3{,}33+2{,}5=5{,}83$ A direto.`],
        takeaway: r`Grandezas defasadas $90°$ somam por Pitágoras.`,
      }),
      exm(r`Por que a rede elétrica usa CA e não CC?`, r`Transformadores.`, [r`CA permite elevar a tensão com transformadores para transmitir com pouca perda e baixar perto do consumo.`], r`Por causa dos transformadores (transmissão eficiente)`, {
        takeaway: r`Transformador só funciona com fluxo variável.`,
      }),
      exm(r`Largura de banda de um RLC série: $\Delta\omega=\frac RL$. Para $R=10$ Ω e $L=0{,}1$ H?`, r`Substitua.`, [r`$\frac{10}{0{,}1}=100$.`, r`$100$ rad/s.`, r`Em hertz: $\frac{100}{2\pi}$.`], r`$100$ rad/s ($\approx16$ Hz)`, {
        takeaway: r`$Q=\omega_0/\Delta\omega$.`,
      }),
      exm(r`Valor eficaz de uma onda quadrada de amplitude $V_0$ e de uma onda triangular.`, r`Média de $v^2$.`, [r`Eficaz = raiz da média de $v^2$.`, r`Quadrada: $V_0^2$ sempre. Triangular: $\frac{V_0^2}{3}$.`], r`$V_0$ e $V_0/\sqrt3$`, {
        takeaway: r`O $\sqrt2$ é só da senoide.`,
      }),
    ],
  ],
  moreTopics: [],
};
