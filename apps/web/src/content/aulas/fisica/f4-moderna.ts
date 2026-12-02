import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f4TempoDistancia: Lesson = {
  slug: "relatividade-do-tempo-e-das-distancias",
  title: "Relatividade do Tempo e das Distâncias",
  summary: "Postulados de Einstein, simultaneidade, dilatação do tempo e contração do comprimento.",
  goals: [
    "Enunciar os postulados da relatividade especial",
    "Calcular a dilatação do tempo e o fator de Lorentz",
    "Calcular a contração do comprimento",
  ],
  sections: [
    {
      id: "postulados",
      title: "Postulados e consequências",
      blocks: [
        {
          type: "list",
          items: [
            r`**1º postulado:** as leis da física são as mesmas em todos os referenciais inerciais.`,
            r`**2º postulado:** a velocidade da luz no vácuo é $c$ para qualquer observador inercial, independente do movimento da fonte.`,
            r`Consequência: eventos simultâneos para um observador podem não ser para outro.`,
          ],
        },
        {
          type: "formula",
          title: "Dilatação do tempo e contração",
          text: r`$$\gamma=\frac{1}{\sqrt{1-v^2/c^2}},\qquad \Delta t=\gamma\Delta t_0,\qquad L=\frac{L_0}{\gamma}$$ $\Delta t_0$ é o **tempo próprio** (medido no referencial em que os eventos ocorrem no mesmo lugar); $L_0$ é o **comprimento próprio** (em repouso).`,
        },
        {
          type: "example",
          statement: r`Múons vivem $2{,}2\,\mu$s em repouso e são criados a $0{,}995c$. Quanto vivem no referencial da Terra e que distância percorrem?`,
          steps: [r`$\gamma=\frac{1}{\sqrt{1-0{,}990}}=10$.`, r`$\Delta t=22\,\mu$s; $d=0{,}995\cdot3\times10^8\cdot2{,}2\times10^{-5}$.`],
          answer: r`$22\,\mu$s e $\approx6{,}6$ km (sem a relatividade seriam $660$ m)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\gamma$ para $v=0{,}6c$.`, r`$\frac1{\sqrt{1-0{,}36}}$.`, [r`$\frac1{0{,}8}$.`], r`$1{,}25$`),
      ex(r`$\gamma$ para $v=0{,}8c$.`, r`$\frac1{\sqrt{0{,}36}}$.`, [r`$\frac1{0{,}6}$.`], r`$\approx1{,}67$`),
      ex(r`Relógio a $0{,}6c$ marca $1$ h. Quanto passou na Terra?`, r`$\gamma\Delta t_0$.`, [r`$1{,}25$ h.`], r`$1{,}25$ h`),
      ex(r`Nave de $100$ m (em repouso) a $0{,}8c$. Comprimento medido da Terra?`, r`$L_0/\gamma$.`, [r`$100\cdot0{,}6$.`], r`$60$ m`),
      ex(r`Um feixe de luz sai de uma nave a $0{,}5c$. Com que velocidade a Terra mede a luz?`, r`2º postulado.`, [r`$c$.`], r`$c$`),
    ],
    [
      ex(r`A que velocidade $\gamma=2$?`, r`$1-\frac{v^2}{c^2}=\frac14$.`, [r`$v=\frac{\sqrt3}{2}c$.`], r`$\approx0{,}866c$`),
      ex(r`Viagem a uma estrela a $4$ anos-luz a $0{,}8c$. Tempo na Terra e na nave?`, r`$\frac{4}{0{,}8}$ e $/\gamma$.`, [r`Terra: $5$ anos; nave: $5\cdot0{,}6=3$ anos.`], r`$5$ anos na Terra e $3$ na nave`),
      ex(r`Distância até a estrela medida pela nave.`, r`Contração.`, [r`$4\cdot0{,}6$.`], r`$2{,}4$ anos-luz`),
      ex(r`Avião a $300$ m/s: quanto o relógio dele atrasa por dia (use $\gamma\approx1+\frac{v^2}{2c^2}$)?`, r`$\frac{v^2}{2c^2}\cdot86\,400$.`, [r`$\frac{9\times10^4}{1{,}8\times10^{17}}=5\times10^{-13}$.`], r`$\approx43$ ns por dia`),
      ex(r`A contração do comprimento ocorre em que direção?`, r`Movimento.`, [r`Só na direção do movimento.`], r`Só na direção do movimento`),
    ],
    [
      ex(r`Píon com meia-vida de $18$ ns em repouso percorre $36$ m antes de decair (em média, uma meia-vida). Velocidade?`, r`$d=v\gamma\tau$.`, [r`$\frac{v}{\sqrt{1-v^2/c^2}}=\frac{36}{1{,}8\times10^{-8}}=2\times10^9$ m/s.`, r`$\frac{\beta}{\sqrt{1-\beta^2}}=6{,}67$: $\beta^2=\frac{44{,}4}{45{,}4}$.`], r`$v\approx0{,}989c$`),
      ex(r`Por que, no referencial do múon, ele chega ao chão?`, r`A atmosfera contraída.`, [r`Para o múon, a espessura da atmosfera está contraída por $\gamma$.`], r`A atmosfera fica $\gamma$ vezes mais fina para ele`),
      ex(r`Barra de $1$ m a $30°$ do movimento, em repouso. Com $v=0{,}8c$, que comprimento e ângulo a Terra mede?`, r`Só a componente paralela contrai.`, [r`$L_x=0{,}866\cdot0{,}6=0{,}52$; $L_y=0{,}5$.`, r`$L=\sqrt{0{,}27+0{,}25}$; $\tan\theta=\frac{0{,}5}{0{,}52}$.`], r`$\approx0{,}72$ m a $\approx43{,}9°$`),
      ex(r`Satélites GPS ($v\approx3{,}9$ km/s): atraso por dia só pela relatividade especial.`, r`$\frac{v^2}{2c^2}\cdot86\,400$.`, [r`$\frac{1{,}52\times10^7}{1{,}8\times10^{17}}\cdot86\,400$.`], r`$\approx7\,\mu$s por dia (fora o efeito gravitacional, que é maior e oposto)`),
      ex(r`Relógio de luz: deduza $\Delta t=\gamma\Delta t_0$.`, r`Pulso indo e voltando num espelho a distância $D$, visto de fora.`, [r`Em repouso: $\Delta t_0=\frac{2D}{c}$.`, r`Visto de fora: $c\frac{\Delta t}{2}=\sqrt{D^2+\left(v\frac{\Delta t}{2}\right)^2}$.`], r`$\Delta t=\frac{2D/c}{\sqrt{1-v^2/c^2}}=\gamma\Delta t_0$`),
    ],
    [
      ex(r`Paradoxo dos gêmeos: por que não é simétrico?`, r`Quem muda de referencial?`, [r`O gêmeo viajante acelera e muda de referencial inercial na volta; o da Terra não.`], r`Só o viajante muda de referencial (acelera)`),
      ex(r`Gêmeo vai a $0{,}6c$ até uma estrela a $3$ anos-luz e volta. Idades ganhas?`, r`Terra: $\frac{6}{0{,}6}$.`, [r`Terra: $10$ anos; viajante: $10/1{,}25$.`], r`$10$ anos na Terra e $8$ para o viajante`),
      ex(r`Paradoxo da garagem: carro de $5$ m (próprio) a $0{,}8c$ numa garagem de $4$ m. Cabe?`, r`Simultaneidade.`, [r`Para a garagem, o carro tem $3$ m: cabe. Para o carro, a garagem tem $2{,}4$ m: não cabe.`, r`Os dois estão certos: "fechar as portas ao mesmo tempo" não é simultâneo para ambos.`], r`Depende do referencial; a simultaneidade resolve o paradoxo`),
      ex(r`Para $v\ll c$, mostre que $\gamma\approx1+\frac12\frac{v^2}{c^2}$.`, r`Série binomial.`, [r`$(1-x)^{-1/2}\approx1+\frac x2$.`], r`$\gamma\approx1+v^2/(2c^2)$`),
      ex(r`Raio cósmico com $\gamma=10^{10}$ atravessa a Via Láctea ($10^5$ anos-luz). Quanto tempo no referencial dele?`, r`$\frac{10^5\text{ anos}}{\gamma}$.`, [r`$10^{-5}$ ano.`], r`$\approx5$ minutos`),
    ],
  ],
  moreTopics: [],
};

export const f4Lorentz: Lesson = {
  slug: "transformacao-de-lorentz",
  title: "Transformação de Lorentz",
  summary: "Transformação de Lorentz, relatividade da simultaneidade, composição de velocidades e intervalo invariante.",
  goals: [
    "Aplicar a transformação de Lorentz a eventos",
    "Compor velocidades relativisticamente",
    "Usar o intervalo de espaço-tempo invariante",
  ],
  sections: [
    {
      id: "lorentz",
      title: "Transformação de Lorentz",
      blocks: [
        {
          type: "formula",
          title: "Transformação de Lorentz (movimento em x)",
          text: r`$$x'=\gamma(x-vt),\qquad t'=\gamma\left(t-\frac{vx}{c^2}\right),\qquad y'=y,\ z'=z$$`,
        },
        {
          type: "formula",
          title: "Composição de velocidades",
          text: r`$$u'=\frac{u-v}{1-uv/c^2},\qquad u=\frac{u'+v}{1+u'v/c^2}$$ Nunca passa de $c$.`,
        },
        {
          type: "formula",
          title: "Intervalo invariante",
          text: r`$$s^2=(c\Delta t)^2-(\Delta x)^2$$ Tem o mesmo valor em todos os referenciais. $s^2>0$: tipo tempo (pode haver causa e efeito); $s^2<0$: tipo espaço.`,
        },
        {
          type: "example",
          statement: r`Nave a $0{,}8c$ dispara um projétil a $0{,}5c$ para a frente (em relação a ela). Velocidade medida na Terra?`,
          steps: [r`$u=\frac{0{,}5+0{,}8}{1+0{,}4}c$.`],
          answer: r`$\approx0{,}929c$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Duas naves se aproximam, cada uma a $0{,}5c$ em relação à Terra. Velocidade de uma em relação à outra?`, r`$\frac{0{,}5+0{,}5}{1+0{,}25}$.`, [r`$\frac{1}{1{,}25}$.`], r`$0{,}8c$`),
      ex(r`Composição de $c$ com qualquer $v$.`, r`$\frac{c+v}{1+v/c}$.`, [r`$c$.`], r`$c$`),
      ex(r`Para $v\ll c$, a transformação de Lorentz vira o quê?`, r`$\gamma\to1$, $\frac{vx}{c^2}\to0$.`, [r`$x'=x-vt$, $t'=t$.`], r`A transformação de Galileu`),
      ex(r`Intervalo entre eventos com $\Delta t=5$ s e $\Delta x=3c\cdot$s (unidades com $c=1$).`, r`$25-9$.`, [r`$16$.`], r`$s^2=16$ (tipo tempo)`),
      ex(r`As coordenadas perpendiculares ao movimento mudam?`, r`$y'=y$.`, [r`Não.`], r`Não`),
    ],
    [
      ex(r`Evento em $x=100$ m, $t=0$ no solo. Em $S'$ a $0{,}6c$, quando ocorre?`, r`$t'=\gamma(t-vx/c^2)$.`, [r`$1{,}25\cdot\left(-\frac{0{,}6\cdot100}{3\times10^8}\right)$.`], r`$t'=-2{,}5\times10^{-7}$ s`),
      ex(r`Dois eventos simultâneos no solo separados por $600$ m. Diferença de tempo para uma nave a $0{,}8c$?`, r`$\gamma\frac{v\Delta x}{c^2}$.`, [r`$\frac{v\Delta x}{c^2}=\frac{0{,}8c\cdot600}{c^2}=\frac{480}{3\times10^8}=1{,}6\times10^{-6}$ s.`, r`$\Delta t'=\gamma\cdot1{,}6\times10^{-6}=1{,}67\cdot1{,}6\times10^{-6}$.`], r`$\approx2{,}7\,\mu$s`),
      ex(r`Elétron a $0{,}9c$ visto de um próton que vem em sentido oposto a $0{,}9c$.`, r`$\frac{1{,}8}{1+0{,}81}$.`, [r`$\frac{1{,}8}{1{,}81}$.`], r`$\approx0{,}9945c$`),
      ex(r`Evento A em $(0,0)$ e B em $\Delta x=4$ anos-luz, $\Delta t=3$ anos. Pode A causar B?`, r`Intervalo.`, [r`$9-16<0$: tipo espaço.`], r`Não: nem a luz chega a tempo`),
      ex(r`No caso anterior, há um referencial em que A e B são simultâneos? Com que velocidade?`, r`$t'=0$: $\Delta t=\frac{v\Delta x}{c^2}$.`, [r`$v=\frac{3}{4}c$.`], r`Sim, a $0{,}75c$`),
    ],
    [
      ex(r`Nave a $0{,}6c$ emite um pulso para trás. Velocidade do pulso na Terra?`, r`Luz.`, [r`$c$.`], r`$c$`),
      ex(r`Objeto se move a $u'_y=0{,}5c$ (perpendicular) numa nave a $0{,}6c$ em $x$. Velocidade em $y$ medida da Terra?`, r`$u_y=\frac{u'_y}{\gamma(1+u'_xv/c^2)}$ com $u'_x=0$.`, [r`$\frac{0{,}5}{1{,}25}$.`], r`$0{,}4c$`),
      ex(r`Mostre que $s^2$ é invariante usando a transformação de Lorentz.`, r`Calcule $(c\Delta t')^2-(\Delta x')^2$.`, [r`$\gamma^2[(c\Delta t-\beta\Delta x)^2-(\Delta x-\beta c\Delta t)^2]=\gamma^2(1-\beta^2)[(c\Delta t)^2-\Delta x^2]$.`], r`É igual a $(c\Delta t)^2-\Delta x^2$`),
      ex(r`Tempo próprio entre dois eventos com $\Delta t=10$ s e $\Delta x=6c\cdot$s.`, r`$\Delta\tau=\frac sc$.`, [r`$\sqrt{100-36}$.`], r`$8$ s`),
      ex(r`Parâmetro de velocidade (rapidez): $\tanh\phi=v/c$. Mostre que rapidezes se somam.`, r`$\tanh(a+b)$.`, [r`$\tanh(\phi_1+\phi_2)=\frac{\tanh\phi_1+\tanh\phi_2}{1+\tanh\phi_1\tanh\phi_2}$: é a composição de velocidades.`], r`$\phi=\phi_1+\phi_2$`),
    ],
    [
      ex(r`Deduza a dilatação do tempo a partir da transformação de Lorentz.`, r`Relógio parado em $S'$: $\Delta x'=0$.`, [r`Use a inversa: $\Delta t=\gamma\left(\Delta t'+\frac{v\Delta x'}{c^2}\right)=\gamma\Delta t'$.`], r`$\Delta t=\gamma\Delta t_0$`),
      ex(r`Deduza a contração a partir da transformação.`, r`Barra parada em $S'$; meça as pontas ao mesmo tempo em $S$.`, [r`$\Delta x'=\gamma(\Delta x-v\cdot0)$.`], r`$\Delta x=\Delta x'/\gamma$`),
      ex(r`Experimento de Fizeau: luz na água em movimento. Velocidade da luz para a água a $v$ ($n$ é o índice).`, r`Componha $c/n$ com $v$.`, [r`$\frac{c/n+v}{1+v/(nc)}\approx\frac cn+v\left(1-\frac1{n^2}\right)$.`], r`$\approx\frac cn+v\left(1-\frac1{n^2}\right)$ (coeficiente de arrasto de Fresnel)`),
      ex(r`Duas naves partem da Terra em sentidos opostos a $0{,}9c$. Uma delas vê a outra a que velocidade?`, r`Composição.`, [r`$\frac{1{,}8}{1{,}81}$.`], r`$\approx0{,}9945c$`),
      ex(r`Em que condição a ordem temporal de dois eventos pode se inverter entre referenciais?`, r`Intervalo.`, [r`Só se forem separados de forma tipo espaço ($|\Delta x|>c|\Delta t|$).`], r`Só para eventos sem possível relação causal`),
    ],
  ],
  moreTopics: [],
};

export const f4DopplerRelativistico: Lesson = {
  slug: "efeito-doppler-relativistico",
  title: "Efeito Doppler Relativístico",
  summary: "Doppler da luz, desvio para o vermelho, expansão do universo e Doppler transversal.",
  goals: [
    "Aplicar a fórmula do Doppler relativístico",
    "Calcular velocidades a partir do desvio espectral",
    "Entender o Doppler transversal",
  ],
  sections: [
    {
      id: "doppler",
      title: "Doppler da luz",
      blocks: [
        {
          type: "formula",
          title: "Doppler longitudinal",
          text: r`$$f=f_0\sqrt{\frac{1-\beta}{1+\beta}}\ \text{(afastando)},\qquad \beta=\frac vc,\qquad z=\frac{\Delta\lambda}{\lambda_0}$$ Para a luz só importa a velocidade relativa (não há meio). Para $v\ll c$: $z\approx\beta$.`,
        },
        {
          type: "text",
          text: r`Fontes se afastando: **desvio para o vermelho**; aproximando: para o azul. Galáxias distantes mostram desvio para o vermelho proporcional à distância: a expansão do universo (lei de Hubble, $v=H_0d$).`,
        },
        {
          type: "formula",
          title: "Doppler transversal",
          text: r`$$f=\frac{f_0}{\gamma}$$ Mesmo com movimento perpendicular à linha de visada há desvio: é a dilatação do tempo, sem análogo clássico.`,
        },
        {
          type: "example",
          statement: r`Galáxia se afasta a $0{,}1c$. Onde aparece a linha de $656{,}3$ nm?`,
          steps: [r`$\lambda=\lambda_0\sqrt{\frac{1+\beta}{1-\beta}}=656{,}3\sqrt{\frac{1{,}1}{0{,}9}}$.`],
          answer: r`$\approx725{,}6$ nm`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Fonte se afasta: a luz fica mais vermelha ou mais azul?`, r`$\lambda$ aumenta.`, [r`Vermelha.`], r`Mais vermelha`),
      ex(r`Estrela se afasta a $30$ km/s. Desvio relativo $z$?`, r`$z\approx v/c$.`, [r`$10^{-4}$.`], r`$10^{-4}$`),
      ex(r`O Doppler da luz depende de quem se move (fonte ou observador)?`, r`Sem meio.`, [r`Só da velocidade relativa.`], r`Não, só da velocidade relativa`),
      ex(r`O que diz a lei de Hubble?`, r`Velocidade e distância.`, [r`Galáxias se afastam com velocidade proporcional à distância.`], r`$v=H_0d$`),
      ex(r`Linha de $500$ nm medida a $505$ nm. Velocidade ($v\ll c$)?`, r`$z=0{,}01$.`, [r`$0{,}01c$.`], r`$3000$ km/s, afastando`),
    ],
    [
      ex(r`Fonte se aproxima a $0{,}6c$ emitindo $f_0$. Frequência observada?`, r`$\sqrt{\frac{1+\beta}{1-\beta}}$.`, [r`$\sqrt{\frac{1{,}6}{0{,}4}}=2$.`], r`$2f_0$`),
      ex(r`E se afastando a $0{,}6c$?`, r`Inverso.`, [r`$\frac12$.`], r`$f_0/2$`),
      ex(r`Quasar com $z=2$. Velocidade (fórmula especial)?`, r`$1+z=\sqrt{\frac{1+\beta}{1-\beta}}$.`, [r`$9=\frac{1+\beta}{1-\beta}$: $\beta=0{,}8$.`], r`$0{,}8c$ (na cosmologia, interpreta-se como expansão do espaço)`),
      ex(r`Com $H_0=70$ km/s/Mpc, distância de uma galáxia a $7000$ km/s.`, r`$d=v/H_0$.`, [r`$100$.`], r`$100$ Mpc`),
      ex(r`Doppler transversal para $v=0{,}6c$.`, r`$f_0/\gamma$.`, [r`$0{,}8f_0$.`], r`$0{,}8f_0$`),
    ],
    [
      ex(r`Mostre que, para $\beta\ll1$, $f\approx f_0(1-\beta)$ (afastando).`, r`Expanda.`, [r`$\sqrt{\frac{1-\beta}{1+\beta}}\approx(1-\frac\beta2)(1-\frac\beta2)$.`], r`$f\approx f_0(1-\beta)$, igual ao clássico`),
      ex(r`Radar mede um carro a $30$ m/s com $10$ GHz. Diferença de frequência do eco (aproximando)?`, r`$\Delta f\approx2f\beta$.`, [r`$2\cdot10^{10}\cdot10^{-7}$.`], r`$2$ kHz`),
      ex(r`Idade aproximada do universo como $1/H_0$ ($H_0=70$ km/s/Mpc, $1$ Mpc $=3{,}09\times10^{19}$ km).`, r`$\frac{3{,}09\times10^{19}}{70}$ s.`, [r`$4{,}4\times10^{17}$ s.`], r`$\approx14$ bilhões de anos`),
      ex(r`Um astronauta a $0{,}8c$ se afastando manda sinais a cada $1$ s (tempo dele). A cada quanto tempo a Terra recebe?`, r`$T=T_0\sqrt{\frac{1+\beta}{1-\beta}}$.`, [r`$\sqrt{\frac{1{,}8}{0{,}2}}=3$.`], r`A cada $3$ s`),
      ex(r`E na volta, aproximando a $0{,}8c$?`, r`Fator inverso.`, [r`$\frac13$.`], r`A cada $\frac13$ s`),
    ],
    [
      ex(r`Gêmeos com sinais: viajante a $0{,}8c$ vai $3$ anos (tempo dele) e volta $3$ anos, mandando um sinal por ano. Quantos sinais a Terra recebe e em quanto tempo?`, r`Ida: a cada $3$ anos; volta: a cada $\frac13$.`, [r`Ida: $3$ sinais em $9$ anos; volta: $3$ sinais em $1$ ano.`], r`$6$ sinais em $10$ anos da Terra`),
      ex(r`Deduza a fórmula do Doppler relativístico combinando o Doppler clássico (fonte se afastando) com a dilatação do tempo.`, r`$f=\frac{f_{fonte}}{1+\beta}$ com $f_{fonte}=\frac{f_0}{\gamma}$.`, [r`$\frac{f_0\sqrt{1-\beta^2}}{1+\beta}=f_0\sqrt{\frac{1-\beta}{1+\beta}}$.`], r`$f=f_0\sqrt{(1-\beta)/(1+\beta)}$`),
      ex(r`Por que a radiação cósmica de fundo parece um pouco mais quente na direção em que a Terra se move?`, r`Doppler.`, [r`Movendo-se em direção a uma parte do céu, os fótons chegam com frequência maior (desvio para o azul).`], r`Doppler: azulamento na direção do movimento ($\sim370$ km/s)`),
      ex(r`Desvio gravitacional: luz saindo da superfície do Sol tem $\frac{\Delta\lambda}\lambda\approx\frac{GM}{Rc^2}$. Calcule ($GM=1{,}33\times10^{20}$, $R=7\times10^8$ m).`, r`Substitua.`, [r`$\frac{1{,}33\times10^{20}}{7\times10^8\cdot9\times10^{16}}$.`], r`$\approx2{,}1\times10^{-6}$`),
      ex(r`Binária espectroscópica: linha oscila entre $656{,}25$ e $656{,}35$ nm com período de $10$ dias. Velocidade orbital (projetada)?`, r`$\Delta\lambda/2$ em relação ao centro.`, [r`$\frac{0{,}05}{656{,}3}c$.`], r`$\approx23$ km/s`),
    ],
  ],
  moreTopics: [],
};

export const f4MomentoEnergiaRel: Lesson = {
  slug: "momento-e-energia-relativisticos",
  title: "Momento e Energia Relativísticos",
  summary: "Momento relativístico, energia de repouso, energia cinética relativística, relação energia-momento e conversão massa-energia.",
  goals: [
    "Calcular momento e energia relativísticos",
    "Usar a relação energia-momento",
    "Aplicar a conversão massa-energia a reações",
  ],
  sections: [
    {
      id: "energia",
      title: "Energia e momento",
      blocks: [
        {
          type: "formula",
          title: "Momento e energia",
          text: r`$$\vec p=\gamma m\vec v,\qquad E=\gamma mc^2,\qquad K=(\gamma-1)mc^2,\qquad E_0=mc^2$$`,
        },
        {
          type: "formula",
          title: "Relação energia-momento",
          text: r`$$E^2=(pc)^2+(mc^2)^2$$ Para partículas sem massa (fótons): $E=pc$. Unidades úteis: elétron $mc^2=0{,}511$ MeV; próton $938$ MeV.`,
        },
        {
          type: "text",
          text: r`Massa é uma forma de energia. Numa reação, a diferença de massa entre reagentes e produtos vira energia: $Q=\Delta m\,c^2$ ($1$ u $=931{,}5$ MeV).`,
        },
        {
          type: "example",
          statement: r`Elétron com energia cinética de $1$ MeV. Calcule $\gamma$ e a velocidade.`,
          steps: [r`$\gamma=1+\frac{K}{mc^2}=1+\frac{1}{0{,}511}=2{,}96$.`, r`$\beta=\sqrt{1-\frac1{\gamma^2}}=\sqrt{1-0{,}114}$.`],
          answer: r`$\gamma\approx2{,}96$ e $v\approx0{,}94c$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Energia de repouso de $1$ g.`, r`$mc^2$.`, [r`$10^{-3}\cdot9\times10^{16}$.`], r`$9\times10^{13}$ J`),
      ex(r`Energia total de um próton com $\gamma=2$.`, r`$\gamma mc^2$.`, [r`$2\cdot938$.`], r`$1876$ MeV`),
      ex(r`Energia cinética desse próton.`, r`$(\gamma-1)mc^2$.`, [r`$938$.`], r`$938$ MeV`),
      ex(r`Momento de um fóton de $3$ eV.`, r`$E/c$.`, [r`$3$ eV/$c$.`], r`$3$ eV/$c$ ($1{,}6\times10^{-27}$ kg·m/s)`),
      ex(r`Por que nenhum corpo com massa chega a $c$?`, r`$\gamma\to\infty$.`, [r`A energia necessária cresce sem limite.`], r`Precisaria de energia infinita`),
    ],
    [
      ex(r`Momento de um elétron a $0{,}8c$ em MeV/$c$.`, r`$\gamma m v$, $\gamma=\frac53$.`, [r`$\frac53\cdot0{,}511\cdot0{,}8$.`], r`$\approx0{,}68$ MeV/$c$`),
      ex(r`Velocidade em que $K=mc^2$.`, r`$\gamma=2$.`, [r`$\beta=\frac{\sqrt3}2$.`], r`$\approx0{,}866c$`),
      ex(r`Partícula com $E=5$ GeV e $p=4$ GeV/$c$. Massa?`, r`$m^2c^4=E^2-p^2c^2$.`, [r`$25-16$.`], r`$3$ GeV/$c^2$`),
      ex(r`Energia liberada quando $1$ kg de matéria se aniquila com $1$ kg de antimatéria.`, r`$2mc^2$.`, [r`$1{,}8\times10^{17}$.`], r`$1{,}8\times10^{17}$ J`),
      ex(r`O Sol emite $3{,}8\times10^{26}$ W. Quanta massa perde por segundo?`, r`$P/c^2$.`, [r`$\frac{3{,}8\times10^{26}}{9\times10^{16}}$.`], r`$\approx4{,}2\times10^9$ kg/s`),
    ],
    [
      ex(r`Fusão: $4$ prótons ($1{,}00728$ u cada) formam um núcleo de hélio ($4{,}00151$ u) e dois pósitrons (desprezíveis aqui). Energia liberada?`, r`$\Delta m\cdot931{,}5$ MeV.`, [r`$\Delta m=4{,}02912-4{,}00151=0{,}02761$ u.`], r`$\approx25{,}7$ MeV`),
      ex(r`Elétron acelerado por $1$ MV. Velocidade?`, r`$K=1$ MeV: mesmo exemplo.`, [r`$\gamma=2{,}96$.`], r`$\approx0{,}94c$`),
      ex(r`Compare o momento clássico e o relativístico de um próton a $0{,}9c$.`, r`$\gamma=2{,}29$.`, [r`O relativístico é $2{,}29$ vezes maior.`], r`$p_{rel}\approx2{,}29\,p_{cl}$`),
      ex(r`Píon ($140$ MeV) em repouso decai em dois fótons. Energia de cada?`, r`Momento total zero.`, [r`Fótons opostos com a mesma energia.`], r`$70$ MeV cada`),
      ex(r`Mostre que $K\approx\frac12mv^2$ para $v\ll c$.`, r`$\gamma\approx1+\frac{v^2}{2c^2}$.`, [r`$(\gamma-1)mc^2\approx\frac{v^2}{2c^2}mc^2$.`], r`$K\approx\frac12mv^2$`),
    ],
    [
      ex(r`Energia limiar para criar um par próton-antipróton colidindo um próton contra outro parado.`, r`No limiar, produtos parados no CM: $E_{CM}=4mc^2$.`, [r`$s=(E+mc^2)^2-p^2c^2=2mc^2E+2m^2c^4=16m^2c^4$.`, r`$E=7mc^2$; $K=6mc^2$.`], r`$K=6mc^2\approx5{,}6$ GeV`),
      ex(r`Por que aceleradores modernos colidem feixes opostos?`, r`Energia disponível no CM.`, [r`Com feixes opostos, toda a energia está no centro de massa; contra alvo fixo, a maior parte vira movimento dos produtos.`], r`Para aproveitar toda a energia no centro de massa`),
      ex(r`Mostre que $\frac{pc}{E}=\frac vc$.`, r`Divida $\gamma mvc$ por $\gamma mc^2$.`, [r`$\frac{\gamma mvc}{\gamma mc^2}$.`], r`$pc/E=v/c$`),
      ex(r`Fóton de $1$ MeV pode virar um par elétron-pósitron no vácuo?`, r`Momento e energia.`, [r`Precisaria de $1{,}022$ MeV e, sozinho, não conserva o momento; precisa de um núcleo próximo.`], r`Não: falta energia e ainda é preciso um núcleo para o momento`),
      ex(r`Por que uma mola comprimida tem massa um pouco maior que relaxada? Estime para $10$ J.`, r`$\Delta m=E/c^2$.`, [r`$\frac{10}{9\times10^{16}}$.`], r`$\approx1{,}1\times10^{-16}$ kg a mais`),
    ],
  ],
  moreTopics: [],
};

export const f4Fotons: Lesson = {
  slug: "propriedades-dos-fotons",
  title: "Propriedades dos Fótons",
  summary: "Quantização da luz, energia e momento do fóton e efeito fotoelétrico.",
  goals: [
    "Calcular energia e momento de fótons",
    "Explicar o efeito fotoelétrico",
    "Usar a equação de Einstein do efeito fotoelétrico",
  ],
  sections: [
    {
      id: "fotons",
      title: "Fótons e efeito fotoelétrico",
      blocks: [
        {
          type: "formula",
          title: "Energia e momento do fóton",
          text: r`$$E=hf=\frac{hc}{\lambda},\qquad p=\frac h\lambda,\qquad h=6{,}63\times10^{-34}\ \text{J·s},\quad hc\approx1240\ \text{eV·nm}$$`,
        },
        {
          type: "formula",
          title: "Efeito fotoelétrico",
          text: r`$$K_{max}=hf-\phi,\qquad eV_0=K_{max},\qquad f_{corte}=\frac{\phi}{h}$$ $\phi$ é a função trabalho do metal.`,
        },
        {
          type: "list",
          items: [
            r`Abaixo da frequência de corte não sai elétron, por mais intensa que seja a luz.`,
            r`A energia dos elétrons depende da frequência, não da intensidade; a intensidade muda só o **número** de elétrons.`,
            r`Os elétrons saem sem atraso. Tudo isso contradiz a teoria ondulatória clássica e mostra que a luz chega em pacotes (fótons).`,
          ],
        },
        {
          type: "example",
          statement: r`Luz de $400$ nm num metal com $\phi=2{,}3$ eV. Energia cinética máxima e potencial de corte?`,
          steps: [r`$E=\frac{1240}{400}=3{,}1$ eV.`, r`$K=3{,}1-2{,}3$.`],
          answer: r`$K_{max}=0{,}8$ eV e $V_0=0{,}8$ V`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Energia de um fóton de $620$ nm em eV.`, r`$1240/\lambda$.`, [r`$2$.`], r`$2$ eV`),
      ex(r`Energia de um fóton de $5\times10^{14}$ Hz em J.`, r`$hf$.`, [r`$6{,}63\times10^{-34}\cdot5\times10^{14}$.`], r`$\approx3{,}3\times10^{-19}$ J`),
      ex(r`Aumentar a intensidade da luz aumenta a energia de cada fotoelétron?`, r`Depende de $f$.`, [r`Não; aumenta o número.`], r`Não, só o número de elétrons`),
      ex(r`Função trabalho de $2$ eV: frequência de corte?`, r`$\phi/h$.`, [r`$\frac{3{,}2\times10^{-19}}{6{,}63\times10^{-34}}$.`], r`$\approx4{,}8\times10^{14}$ Hz`),
      ex(r`Comprimento de onda de corte para $\phi=2$ eV.`, r`$1240/\phi$.`, [r`$620$.`], r`$620$ nm`),
    ],
    [
      ex(r`Luz de $250$ nm em potássio ($\phi=2{,}3$ eV). $K_{max}$?`, r`$E-\phi$.`, [r`$4{,}96-2{,}3$.`], r`$\approx2{,}66$ eV`),
      ex(r`Potencial de corte de $1{,}5$ V com luz de $300$ nm. Função trabalho?`, r`$\phi=E-eV_0$.`, [r`$4{,}13-1{,}5$.`], r`$\approx2{,}63$ eV`),
      ex(r`Quantos fótons por segundo emite uma lâmpada de $60$ W com $600$ nm (suponha toda a luz nesse $\lambda$)?`, r`$P/E$.`, [r`$E=3{,}3\times10^{-19}$ J.`], r`$\approx1{,}8\times10^{20}$`),
      ex(r`Momento de um fóton de $500$ nm.`, r`$h/\lambda$.`, [r`$\frac{6{,}63\times10^{-34}}{5\times10^{-7}}$.`], r`$\approx1{,}3\times10^{-27}$ kg·m/s`),
      ex(r`Gráfico de $V_0$ contra $f$: inclinação?`, r`$V_0=\frac he f-\frac\phi e$.`, [r`$h/e$.`], r`$h/e\approx4{,}14\times10^{-15}$ V·s`),
    ],
    [
      ex(r`Dados: $f_1=8\times10^{14}$ Hz dá $V_0=1{,}2$ V; $f_2=10\times10^{14}$ Hz dá $2{,}0$ V. Calcule $h$ e $\phi$.`, r`Inclinação e intercepto.`, [r`$\frac he=\frac{0{,}8}{2\times10^{14}}=4\times10^{-15}$; $h=6{,}4\times10^{-34}$.`, r`$\phi=hf_1-eV_0=3{,}2-1{,}2$ eV.`], r`$h\approx6{,}4\times10^{-34}$ J·s e $\phi=2{,}0$ eV`),
      ex(r`Por que a luz vermelha forte não arranca elétrons do zinco, mas a ultravioleta fraca sim?`, r`Energia por fóton.`, [r`Cada fóton vermelho tem menos energia que a função trabalho do zinco ($\sim4{,}3$ eV); o UV tem mais.`], r`A energia de cada fóton é que decide`),
      ex(r`Fótons necessários por segundo para $1$ nA de fotocorrente com eficiência de $10\%$.`, r`$\frac{i}{e}/0{,}1$.`, [r`$\frac{10^{-9}}{1{,}6\times10^{-19}}=6{,}25\times10^9$; $/0{,}1$.`], r`$6{,}25\times10^{10}$`),
      ex(r`O olho detecta cerca de $10$ fótons de $500$ nm. Energia?`, r`$10\cdot\frac{1240}{500}$ eV.`, [r`$24{,}8$ eV.`], r`$\approx4\times10^{-18}$ J`),
      ex(r`Força de um feixe de $1$ W de fótons absorvidos.`, r`$P/c$.`, [r`$3{,}3\times10^{-9}$.`], r`$\approx3{,}3$ nN`),
    ],
    [
      ex(r`Mostre que $p=E/c$ do fóton coincide com $p=h/\lambda$.`, r`$E=hc/\lambda$.`, [r`$\frac{hc/\lambda}{c}$.`], r`$p=h/\lambda$`),
      ex(r`Por que o tempo de atraso clássico do efeito fotoelétrico seria longo? Estime para $1$ W/m² e um átomo de $10^{-20}$ m², $\phi=2$ eV.`, r`Tempo para acumular $\phi$.`, [r`Potência no átomo: $10^{-20}$ W; $\frac{3{,}2\times10^{-19}}{10^{-20}}$.`], r`$\approx32$ s (mas o efeito é instantâneo)`),
      ex(r`Células solares: um fóton de $1{,}1$ eV (gap do silício) gera um par elétron-lacuna. Que $\lambda$ máximo é aproveitado?`, r`$1240/E$.`, [r`$\frac{1240}{1{,}1}$.`], r`$\approx1130$ nm`),
      ex(r`Pressão sobre um espelho iluminado por $10^{20}$ fótons/s de $500$ nm em $1$ cm² (refletidos).`, r`$2Np/A$.`, [r`$p=1{,}33\times10^{-27}$; $F=2\cdot10^{20}\cdot1{,}33\times10^{-27}=2{,}65\times10^{-7}$ N.`], r`$\approx2{,}7\times10^{-3}$ Pa`),
      ex(r`Dualidade: como a luz pode ser onda (interferência) e partícula (fotoelétrico)?`, r`Complementaridade.`, [r`Ela se propaga como onda (amplitude de probabilidade) e troca energia em quanta localizados.`], r`Propaga-se como onda e interage como partícula`),
    ],
  ],
  moreTopics: [],
};

export const f4CorpoNegroCompton: Lesson = {
  slug: "radiacao-do-corpo-negro-e-espalhamento-compton",
  title: "Radiação do Corpo Negro e Espalhamento Compton",
  summary: "Radiação térmica, lei de Wien, Stefan-Boltzmann, hipótese de Planck e o espalhamento Compton.",
  goals: [
    "Usar as leis de Wien e de Stefan-Boltzmann",
    "Entender a hipótese de Planck",
    "Calcular o desvio Compton",
  ],
  sections: [
    {
      id: "corpo-negro",
      title: "Corpo negro",
      blocks: [
        {
          type: "formula",
          title: "Leis da radiação térmica",
          text: r`$$\lambda_{max}T=2{,}898\times10^{-3}\ \text{m·K},\qquad I=\sigma T^4$$ O pico do espectro desloca para comprimentos menores ao esquentar (vermelho → branco → azulado).`,
        },
        {
          type: "text",
          text: r`A física clássica previa intensidade infinita no ultravioleta (catástrofe do ultravioleta). **Planck** resolveu supondo que os osciladores só trocam energia em múltiplos de $hf$: nasceu a física quântica.`,
        },
      ],
    },
    {
      id: "compton",
      title: "Espalhamento Compton",
      blocks: [
        {
          type: "formula",
          title: "Desvio Compton",
          text: r`$$\lambda'-\lambda=\frac{h}{mc}(1-\cos\phi),\qquad \frac{h}{m_ec}=2{,}43\ \text{pm}$$ Raios X espalhados por elétrons perdem energia como numa colisão de partículas: prova que o fóton tem momento.`,
        },
        {
          type: "example",
          statement: r`Raios X de $0{,}1$ nm espalhados a $90°$. Novo comprimento de onda?`,
          steps: [r`$\Delta\lambda=2{,}43(1-0)$ pm.`],
          answer: r`$0{,}10243$ nm`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Pico do espectro do Sol ($5800$ K).`, r`$\frac{2{,}898\times10^{-3}}{T}$.`, [r`$5\times10^{-7}$.`], r`$\approx500$ nm`),
      ex(r`Pico do corpo humano ($310$ K).`, r`Wien.`, [r`$9{,}35\times10^{-6}$.`], r`$\approx9{,}3\,\mu$m (infravermelho)`),
      ex(r`Temperatura dobra: potência irradiada?`, r`$T^4$.`, [r`$16$.`], r`$16$ vezes`),
      ex(r`Desvio Compton máximo (para elétrons).`, r`$\phi=180°$.`, [r`$2\cdot2{,}43$.`], r`$4{,}86$ pm`),
      ex(r`O que Planck supôs?`, r`Quantização.`, [r`Energia trocada em pacotes $hf$.`], r`Que a energia é trocada em múltiplos de $hf$`),
    ],
    [
      ex(r`Estrela com pico em $300$ nm. Temperatura?`, r`$T=\frac{2{,}898\times10^{-3}}{\lambda}$.`, [r`$9660$ K.`], r`$\approx9700$ K`),
      ex(r`Radiação cósmica de fundo a $2{,}7$ K: pico?`, r`Wien.`, [r`$1{,}07\times10^{-3}$ m.`], r`$\approx1$ mm (micro-ondas)`),
      ex(r`Compton a $60°$ com $\lambda=0{,}05$ nm. Novo $\lambda$?`, r`$2{,}43(1-0{,}5)$.`, [r`$+1{,}215$ pm.`], r`$\approx0{,}0512$ nm`),
      ex(r`Por que o efeito Compton quase não se nota com luz visível?`, r`$\Delta\lambda$ fixo de pm.`, [r`$2{,}4$ pm é desprezível diante de $500$ nm; com raios X ($\sim0{,}1$ nm) é perceptível.`], r`A variação relativa é minúscula`),
      ex(r`Filamento de lâmpada a $3000$ K: pico e região do espectro.`, r`Wien.`, [r`$966$ nm.`], r`$\approx970$ nm, no infravermelho (por isso é ineficiente)`),
    ],
    [
      ex(r`Energia do elétron após Compton com $\lambda=0{,}1$ nm a $180°$.`, r`Diferença de energias dos fótons.`, [r`$E=12{,}4$ keV; $E'=\frac{1240}{0{,}10486}$ eV $=11{,}83$ keV.`], r`$\approx0{,}57$ keV`),
      ex(r`Raio de uma estrela com $L=3{,}8\times10^{26}$ W e $T=5800$ K.`, r`$L=4\pi R^2\sigma T^4$.`, [r`$R^2=\frac{3{,}8\times10^{26}}{4\pi\cdot5{,}67\times10^{-8}\cdot1{,}13\times10^{15}}$.`], r`$\approx6{,}9\times10^8$ m (o Sol)`),
      ex(r`Deduza o desvio Compton (esboço).`, r`Conserve energia e momento com o elétron relativístico.`, [r`$E=pc$ do fóton; $E_e^2=p_e^2c^2+m^2c^4$.`, r`Eliminando $p_e$ e o ângulo do elétron chega-se a $\frac1{E'}-\frac1E=\frac{1-\cos\phi}{mc^2}$.`], r`$\Delta\lambda=\frac{h}{mc}(1-\cos\phi)$`),
      ex(r`Lei de Rayleigh-Jeans prevê $u\propto f^2T$. O que dá a lei de Planck para $hf\ll kT$?`, r`$\frac{hf}{e^{hf/kT}-1}\approx kT$.`, [r`Recupera Rayleigh-Jeans.`], r`Coincide com Rayleigh-Jeans em baixas frequências`),
      ex(r`Por que, em altas frequências, a lei de Planck não diverge?`, r`$e^{hf/kT}$ grande.`, [r`Para $hf\gg kT$, os modos quase não são excitados: fator $e^{-hf/kT}$.`], r`Os quanta de alta energia são raramente excitados`),
    ],
    [
      ex(r`Constante de Wien a partir de Planck: o máximo de $\frac{x^5}{e^x-1}$ (com $x=\frac{hc}{\lambda kT}$) está em $x\approx4{,}965$. Calcule $\lambda_{max}T$.`, r`$\lambda T=\frac{hc}{4{,}965k}$.`, [r`$\frac{1{,}99\times10^{-25}}{4{,}965\cdot1{,}38\times10^{-23}}$.`], r`$\approx2{,}9\times10^{-3}$ m·K`),
      ex(r`Compton inverso: elétrons muito energéticos espalham fótons de baixa energia. O que acontece com os fótons?`, r`Energia transferida ao fóton.`, [r`Os fótons ganham energia (podem virar raios X ou gama).`], r`Ganham energia (importante em astrofísica)`),
      ex(r`Por que o céu noturno não brilha como a superfície de uma estrela (paradoxo de Olbers)?`, r`Idade finita e expansão.`, [r`O universo tem idade finita (luz de longe ainda não chegou) e a expansão desvia a luz para o vermelho.`], r`Idade finita do universo e desvio para o vermelho`),
      ex(r`Potência irradiada pela Terra como corpo negro a $255$ K ($R=6{,}4\times10^6$ m).`, r`$4\pi R^2\sigma T^4$.`, [r`$5{,}15\times10^{14}\cdot5{,}67\times10^{-8}\cdot4{,}23\times10^9$.`], r`$\approx1{,}2\times10^{17}$ W`),
      ex(r`Compton em prótons em vez de elétrons: desvio máximo?`, r`$\frac{2h}{m_pc}$.`, [r`$\frac{4{,}86\text{ pm}}{1836}$.`], r`$\approx2{,}6\times10^{-3}$ pm`),
    ],
  ],
  moreTopics: [],
};

export const f4Bohr: Lesson = {
  slug: "espectros-atomicos-e-atomo-de-bohr",
  title: "Espectros Atômicos e Átomo de Bohr",
  summary: "Espectros de linhas, fórmula de Rydberg, modelo de Bohr, níveis de energia do hidrogênio e transições.",
  goals: [
    "Calcular níveis de energia do hidrogênio",
    "Calcular comprimentos de onda de transições",
    "Explicar espectros de emissão e absorção",
  ],
  sections: [
    {
      id: "bohr",
      title: "Modelo de Bohr",
      blocks: [
        {
          type: "formula",
          title: "Níveis do hidrogênio",
          text: r`$$E_n=-\frac{13{,}6\ \text{eV}}{n^2},\qquad r_n=n^2a_0,\ a_0=0{,}0529\ \text{nm},\qquad L=n\hbar$$ Para íons com um elétron e carga nuclear $Z$: $E_n=-\frac{13{,}6Z^2}{n^2}$ eV.`,
        },
        {
          type: "formula",
          title: "Transições",
          text: r`$$hf=E_i-E_f,\qquad \frac1\lambda=R\left(\frac{1}{n_f^2}-\frac{1}{n_i^2}\right),\ R=1{,}097\times10^7\ \text{m}^{-1}$$ Séries: Lyman ($n_f=1$, UV), Balmer ($n_f=2$, visível), Paschen ($n_f=3$, IV).`,
        },
        {
          type: "text",
          text: r`Um gás quente emite só certas cores (espectro de emissão); um gás frio na frente de luz branca absorve essas mesmas cores (linhas escuras). Cada elemento tem sua "impressão digital" espectral.`,
        },
        {
          type: "example",
          statement: r`Transição de $n=3$ para $n=2$ no hidrogênio. Energia e comprimento de onda?`,
          steps: [r`$\Delta E=13{,}6\left(\frac14-\frac19\right)=1{,}89$ eV.`, r`$\lambda=\frac{1240}{1{,}89}$.`],
          answer: r`$1{,}89$ eV e $\approx656$ nm (vermelho, H-alfa)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Energia do nível $n=2$ do hidrogênio.`, r`$-13{,}6/4$.`, [r`$-3{,}4$.`], r`$-3{,}4$ eV`),
      ex(r`Energia de ionização do hidrogênio no estado fundamental.`, r`De $n=1$ ao infinito.`, [r`$13{,}6$.`], r`$13{,}6$ eV`),
      ex(r`Raio da órbita $n=2$.`, r`$n^2a_0$.`, [r`$4\cdot0{,}0529$.`], r`$\approx0{,}21$ nm`),
      ex(r`Que série do hidrogênio cai no visível?`, r`$n_f=2$.`, [r`Balmer.`], r`Balmer`),
      ex(r`Um átomo absorve ou emite ao passar de $n=1$ para $n=3$?`, r`Sobe de nível.`, [r`Absorve.`], r`Absorve`),
    ],
    [
      ex(r`Linha de Lyman de $n=2$ para $1$.`, r`$\Delta E=10{,}2$ eV.`, [r`$\frac{1240}{10{,}2}$.`], r`$\approx122$ nm (UV)`),
      ex(r`Limite da série de Balmer ($n_i\to\infty$).`, r`$\Delta E=3{,}4$ eV.`, [r`$\frac{1240}{3{,}4}$.`], r`$\approx365$ nm`),
      ex(r`Quantas linhas diferentes pode emitir um átomo excitado em $n=4$ ao decair?`, r`Pares de níveis.`, [r`$\binom42=6$.`], r`$6$`),
      ex(r`Energia do estado fundamental do $\mathrm{He^+}$.`, r`$Z=2$.`, [r`$-13{,}6\cdot4$.`], r`$-54{,}4$ eV`),
      ex(r`Linha de $486$ nm do hidrogênio: de que nível parte (série de Balmer)?`, r`$\Delta E=2{,}55$ eV $=13{,}6(\frac14-\frac1{n^2})$.`, [r`$\frac1{n^2}=0{,}25-0{,}1875=0{,}0625$.`], r`$n=4$`),
    ],
    [
      ex(r`Velocidade do elétron na órbita $n=1$ (use $v=\frac{\alpha c}{n}$, $\alpha=\frac1{137}$).`, r`$c/137$.`, [r`$\frac{3\times10^8}{137}$.`], r`$\approx2{,}2\times10^6$ m/s`),
      ex(r`Mostre que a condição $L=n\hbar$ equivale a caber um número inteiro de comprimentos de onda de de Broglie na órbita.`, r`$\lambda=\frac{h}{mv}$.`, [r`$2\pi r=n\lambda=\frac{nh}{mv}$, isto é, $mvr=n\hbar$.`], r`Equivalentes`),
      ex(r`Um fóton de $12{,}75$ eV é absorvido pelo hidrogênio no estado fundamental. Para que nível vai?`, r`$13{,}6(1-\frac1{n^2})=12{,}75$.`, [r`$\frac1{n^2}=0{,}0625$.`], r`$n=4$`),
      ex(r`Elétron de $11$ eV colide com hidrogênio no fundamental. Que transições pode excitar?`, r`Elétrons podem ceder parte da energia.`, [r`$n=1\to2$ exige $10{,}2$ eV; $n=1\to3$, $12{,}1$ eV.`], r`Só $n=1\to2$ (o elétron fica com $0{,}8$ eV)`),
      ex(r`E um fóton de $11$ eV?`, r`Fóton é absorvido inteiro.`, [r`Não corresponde a nenhuma diferença de níveis.`], r`Não é absorvido`),
    ],
    [
      ex(r`Por que o modelo de Bohr falha para átomos com mais de um elétron?`, r`Interação entre elétrons e órbitas.`, [r`Não trata a repulsão entre elétrons nem explica intensidades e desdobramentos; a mecânica quântica completa é necessária.`], r`Ignora a interação entre elétrons; é um modelo semiclássico`),
      ex(r`Efeito da massa do núcleo: troque $m_e$ pela massa reduzida. Diferença relativa das linhas do deutério e do hidrogênio?`, r`$\mu=\frac{m_eM}{m_e+M}$; $E\propto\mu$.`, [r`$\frac{\Delta E}{E}\approx\frac{m_e}{M_H}-\frac{m_e}{M_D}=\frac{1}{1836}-\frac1{3670}$.`], r`$\approx2{,}7\times10^{-4}$ (como se descobriu o deutério)`),
      ex(r`Hidrogênio muônico (múon no lugar do elétron, $m_\mu\approx207m_e$, próton como núcleo): raio do estado fundamental?`, r`$a\propto1/\mu$; $\mu\approx186m_e$.`, [r`$\frac{0{,}0529}{186}$ nm.`], r`$\approx2{,}8\times10^{-4}$ nm`),
      ex(r`Hidrogênio com $n=100$ (átomo de Rydberg): raio?`, r`$n^2a_0$.`, [r`$10^4\cdot0{,}0529$ nm.`], r`$\approx0{,}53\,\mu$m (enorme)`),
      ex(r`Princípio da correspondência: frequência da luz emitida de $n$ para $n-1$, com $n$ grande, comparada à frequência orbital.`, r`$\Delta E\approx\frac{2\cdot13{,}6}{n^3}$ eV.`, [r`Para $n$ grande, as duas coincidem.`], r`Tendem ao mesmo valor (a física clássica reaparece)`),
    ],
  ],
  moreTopics: [],
};

export const f4Dualidade: Lesson = {
  slug: "dualidade-onda-particula-e-a-funcao-de-onda",
  title: "Dualidade Onda-Partícula e a Função de Onda",
  summary: "Comprimento de onda de de Broglie, difração de elétrons, função de onda, probabilidade e princípio da incerteza.",
  goals: [
    "Calcular o comprimento de onda de de Broglie",
    "Interpretar a função de onda como amplitude de probabilidade",
    "Aplicar o princípio da incerteza",
  ],
  sections: [
    {
      id: "de-broglie",
      title: "Ondas de matéria",
      blocks: [
        {
          type: "formula",
          title: "Comprimento de onda de de Broglie",
          text: r`$$\lambda=\frac hp=\frac{h}{mv},\qquad \text{elétron acelerado por }V:\ \lambda=\frac{h}{\sqrt{2meV}}\approx\frac{1{,}226}{\sqrt V}\ \text{nm}$$`,
        },
        {
          type: "text",
          text: r`Elétrons difratam em cristais (Davisson-Germer) e fazem franjas na fenda dupla, mesmo enviados um de cada vez. A **função de onda** $\Psi(x,t)$ descreve a partícula; $|\Psi|^2$ é a densidade de probabilidade de encontrá-la ali: $\int|\Psi|^2dx=1$.`,
        },
        {
          type: "formula",
          title: "Princípio da incerteza",
          text: r`$$\Delta x\,\Delta p\ge\frac\hbar2,\qquad \Delta E\,\Delta t\gtrsim\frac\hbar2,\qquad \hbar=1{,}055\times10^{-34}\ \text{J·s}$$ Não é limite dos instrumentos: posição e momento não têm valores definidos ao mesmo tempo.`,
        },
        {
          type: "example",
          statement: r`Comprimento de onda de um elétron acelerado por $100$ V.`,
          steps: [r`$\lambda=\frac{1{,}226}{\sqrt{100}}$ nm.`],
          answer: r`$\approx0{,}12$ nm (comparável às distâncias atômicas)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\lambda$ de uma bola de $0{,}1$ kg a $10$ m/s.`, r`$h/mv$.`, [r`$\frac{6{,}63\times10^{-34}}{1}$.`], r`$\approx6{,}6\times10^{-34}$ m (imperceptível)`),
      ex(r`$\lambda$ de um elétron acelerado por $10\,000$ V.`, r`$\frac{1{,}226}{\sqrt V}$.`, [r`$\frac{1{,}226}{100}$.`], r`$\approx0{,}012$ nm`),
      ex(r`O que $|\Psi|^2$ representa?`, r`Interpretação de Born.`, [r`Densidade de probabilidade.`], r`A densidade de probabilidade`),
      ex(r`Se a incerteza na posição diminui, a do momento...`, r`Produto mínimo.`, [r`Aumenta.`], r`Aumenta`),
      ex(r`Por que não vemos a natureza ondulatória de objetos do cotidiano?`, r`$\lambda$ ínfimo.`, [r`Comprimentos de onda muitíssimo menores que qualquer abertura.`], r`$\lambda$ é pequeno demais`),
    ],
    [
      ex(r`$\lambda$ de um nêutron térmico ($K=0{,}025$ eV, $m=1{,}67\times10^{-27}$ kg).`, r`$\frac{h}{\sqrt{2mK}}$.`, [r`$\sqrt{2\cdot1{,}67\times10^{-27}\cdot4\times10^{-21}}=3{,}66\times10^{-24}$.`], r`$\approx0{,}18$ nm`),
      ex(r`Elétron confinado em $0{,}1$ nm: incerteza mínima no momento e velocidade.`, r`$\Delta p\ge\frac{\hbar}{2\Delta x}$.`, [r`$\Delta p=5{,}3\times10^{-25}$; $\Delta v=\frac{5{,}3\times10^{-25}}{9{,}11\times10^{-31}}$.`], r`$\Delta v\approx5{,}8\times10^5$ m/s`),
      ex(r`Estado excitado com vida de $10^{-8}$ s. Largura mínima em energia?`, r`$\frac{\hbar}{2\Delta t}$.`, [r`$5{,}3\times10^{-27}$ J.`], r`$\approx3{,}3\times10^{-8}$ eV`),
      ex(r`Tensão que dá a elétrons $\lambda=0{,}1$ nm.`, r`$V=\left(\frac{1{,}226}{\lambda}\right)^2$.`, [r`$12{,}26^2$.`], r`$\approx150$ V`),
      ex(r`Por que microscópios eletrônicos veem detalhes menores que os ópticos?`, r`$\lambda$ do elétron.`, [r`Elétrons de alguns kV têm $\lambda$ de pm, milhares de vezes menor que a da luz visível.`], r`O comprimento de onda dos elétrons é muito menor`),
    ],
    [
      ex(r`$\Psi(x)=Ae^{-|x|/a}$. Ache $A$ para normalizar.`, r`$\int|\Psi|^2dx=1$.`, [r`$A^2\cdot2\int_0^\infty e^{-2x/a}dx=A^2a$.`], r`$A=1/\sqrt a$`),
      ex(r`Mesma função: probabilidade de achar a partícula em $|x|<a$.`, r`$\frac2a\int_0^ae^{-2x/a}dx$.`, [r`$1-e^{-2}$.`], r`$\approx86{,}5\%$`),
      ex(r`Elétrons de $\lambda=0{,}1$ nm numa fenda dupla com $d=1\,\mu$m e tela a $1$ m. Espaçamento das franjas?`, r`$\frac{\lambda L}{d}$.`, [r`$10^{-4}$ m.`], r`$0{,}1$ mm`),
      ex(r`Estime a energia mínima de um elétron num átomo ($\Delta x\sim0{,}1$ nm) pela incerteza.`, r`$K\sim\frac{(\Delta p)^2}{2m}$ com $\Delta p\sim\frac\hbar{\Delta x}$.`, [r`$\frac{(1{,}05\times10^{-24})^2}{2\cdot9{,}11\times10^{-31}}=6\times10^{-19}$ J.`], r`$\sim4$ eV (ordem correta das energias atômicas)`),
      ex(r`Mesma estimativa para um elétron dentro de um núcleo ($10^{-14}$ m). Por que elétrons não ficam no núcleo?`, r`$\Delta p\sim\frac\hbar{10^{-14}}$: relativístico, $E\approx pc$.`, [r`$pc\approx\frac{1{,}05\times10^{-34}\cdot3\times10^8}{10^{-14}}=3{,}2\times10^{-12}$ J $\approx20$ MeV.`], r`Precisaria de $\sim20$ MeV, muito acima das energias nucleares de ligação de elétrons`),
    ],
    [
      ex(r`Velocidade de grupo da onda de matéria é igual à velocidade da partícula. Mostre para $E=\frac{p^2}{2m}$.`, r`$v_g=\frac{d\omega}{dk}=\frac{dE}{dp}$.`, [r`$\frac{dE}{dp}=\frac pm=v$.`], r`$v_g=v$`),
      ex(r`Pacote de onda gaussiano: por que ele se espalha com o tempo?`, r`Dispersão: $\omega\propto k^2$.`, [r`Componentes com momentos diferentes andam a velocidades diferentes.`], r`A relação $\omega(k)$ não é linear (meio dispersivo)`),
      ex(r`Experimento "qual fenda": se detectarmos por qual fenda passa o elétron, o que acontece com as franjas?`, r`Complementaridade.`, [r`A medida perturba o elétron e destrói a coerência entre os caminhos.`], r`As franjas desaparecem`),
      ex(r`Mostre que $\Delta x\Delta p\ge\frac\hbar2$ implica difração numa fenda de largura $a$: estime o ângulo.`, r`$\Delta p_y\sim\frac{h}{a}$.`, [r`$\theta\sim\frac{\Delta p_y}{p}=\frac{h/a}{h/\lambda}=\frac\lambda a$.`], r`$\theta\sim\lambda/a$, como na óptica`),
      ex(r`Por que dizemos que a função de onda não é diretamente observável?`, r`Fase global.`, [r`Só $|\Psi|^2$ (probabilidades) e diferenças de fase têm efeito mensurável; uma fase global não muda nada.`], r`Só suas probabilidades e fases relativas são mensuráveis`),
    ],
  ],
  moreTopics: [],
};

export const f4Schrodinger: Lesson = {
  slug: "equacao-de-schrodinger-independente-do-tempo",
  title: "Equação de Schrödinger Independente do Tempo",
  summary: "Equação de Schrödinger, partícula numa caixa, poço finito, efeito túnel e oscilador harmônico quântico.",
  goals: [
    "Escrever a equação de Schrödinger independente do tempo",
    "Resolver a partícula numa caixa unidimensional",
    "Entender quantização, energia de ponto zero e tunelamento",
  ],
  sections: [
    {
      id: "schrodinger",
      title: "Equação e partícula na caixa",
      blocks: [
        {
          type: "formula",
          title: "Equação de Schrödinger",
          text: r`$$-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+U(x)\psi=E\psi$$ As soluções aceitáveis precisam ser contínuas, normalizáveis e com derivada contínua onde $U$ é finito: isso quantiza a energia.`,
        },
        {
          type: "formula",
          title: "Partícula numa caixa de largura L",
          text: r`$$\psi_n=\sqrt{\frac2L}\sin\frac{n\pi x}{L},\qquad E_n=\frac{n^2h^2}{8mL^2},\quad n=1,2,3\ldots$$ A menor energia não é zero (energia de ponto zero).`,
        },
        {
          type: "list",
          items: [
            r`**Poço finito:** a função de onda penetra nas paredes com decaimento exponencial; há um número finito de níveis.`,
            r`**Efeito túnel:** uma partícula atravessa uma barreira mais alta que sua energia com probabilidade $T\approx e^{-2\kappa L}$, $\kappa=\frac{\sqrt{2m(U-E)}}{\hbar}$.`,
            r`**Oscilador harmônico:** $E_n=\left(n+\frac12\right)\hbar\omega$, níveis igualmente espaçados.`,
          ],
        },
        {
          type: "example",
          statement: r`Elétron numa caixa de $0{,}1$ nm. Energia do estado fundamental?`,
          steps: [r`$E_1=\frac{(6{,}63\times10^{-34})^2}{8\cdot9{,}11\times10^{-31}\cdot10^{-20}}=6{,}0\times10^{-18}$ J.`],
          answer: r`$\approx37{,}6$ eV`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Razão $E_2/E_1$ na caixa.`, r`$n^2$.`, [r`$4$.`], r`$4$`),
      ex(r`Caixa duas vezes mais larga: $E_1$?`, r`$1/L^2$.`, [r`$\frac14$.`], r`Cai para $1/4$`),
      ex(r`Quantos nós internos tem $\psi_3$ na caixa?`, r`$n-1$.`, [r`$2$.`], r`$2$`),
      ex(r`A partícula na caixa pode ter energia zero?`, r`$n\ge1$.`, [r`Não; o mínimo é $E_1>0$.`], r`Não`),
      ex(r`Níveis do oscilador harmônico: espaçamento?`, r`$\hbar\omega$.`, [r`Constante.`], r`$\hbar\omega$, igual entre todos`),
    ],
    [
      ex(r`Elétron numa caixa de $1$ nm: $E_1$.`, r`$E\propto1/L^2$ a partir de $37{,}6$ eV para $0{,}1$ nm.`, [r`$\frac{37{,}6}{100}$.`], r`$\approx0{,}376$ eV`),
      ex(r`Fóton emitido de $n=2$ para $n=1$ nessa caixa de $1$ nm.`, r`$3E_1$.`, [r`$1{,}13$ eV; $\frac{1240}{1{,}13}$.`], r`$\approx1100$ nm`),
      ex(r`Probabilidade de achar a partícula no estado $n=1$ entre $0$ e $L/2$.`, r`Simetria.`, [r`Metade.`], r`$50\%$`),
      ex(r`Energia de ponto zero de um oscilador com $\omega=10^{14}$ rad/s.`, r`$\frac12\hbar\omega$.`, [r`$5{,}3\times10^{-21}$ J.`], r`$\approx0{,}033$ eV`),
      ex(r`O que acontece com o tunelamento se a barreira dobra de espessura?`, r`$e^{-2\kappa L}$.`, [r`O expoente dobra: $T\to T^2$.`], r`A probabilidade cai muito (eleva-se ao quadrado)`),
    ],
    [
      ex(r`Verifique que $\psi_n$ satisfaz a equação de Schrödinger com $U=0$.`, r`Derive duas vezes.`, [r`$\psi''=-\left(\frac{n\pi}L\right)^2\psi$; $E=\frac{\hbar^2}{2m}\frac{n^2\pi^2}{L^2}=\frac{n^2h^2}{8mL^2}$.`], r`Satisfaz com $E_n=n^2h^2/(8mL^2)$`),
      ex(r`Probabilidade de achar a partícula entre $0$ e $L/4$ no estado $n=1$.`, r`$\frac2L\int_0^{L/4}\sin^2\frac{\pi x}{L}dx$.`, [r`$\frac2L\left[\frac x2-\frac{L}{4\pi}\sin\frac{2\pi x}L\right]_0^{L/4}=\frac14-\frac{1}{2\pi}$.`], r`$\approx9{,}1\%$`),
      ex(r`Elétron de $1$ eV numa barreira de $5$ eV e $0{,}5$ nm. Probabilidade de tunelamento aproximada.`, r`$\kappa=\frac{\sqrt{2m\cdot4\text{ eV}}}{\hbar}$.`, [r`$\kappa=\frac{\sqrt{2\cdot9{,}11\times10^{-31}\cdot6{,}4\times10^{-19}}}{1{,}055\times10^{-34}}=1{,}02\times10^{10}$ m⁻¹.`, r`$e^{-2\cdot1{,}02\times10^{10}\cdot5\times10^{-10}}=e^{-10{,}2}$.`], r`$\approx4\times10^{-5}$`),
      ex(r`Mesma barreira para um próton.`, r`$\kappa\propto\sqrt m$: $43$ vezes maior.`, [r`$e^{-10{,}2\cdot43}$.`], r`$\approx10^{-190}$ (praticamente zero)`),
      ex(r`Por que o microscópio de tunelamento consegue "ver" átomos?`, r`$T$ muito sensível à distância.`, [r`A corrente de tunelamento cai cerca de dez vezes por $0{,}1$ nm; mede variações minúsculas de altura.`], r`A corrente depende exponencialmente da distância`),
    ],
    [
      ex(r`Mostre que $\psi_0=Ae^{-m\omega x^2/2\hbar}$ resolve o oscilador e ache a energia.`, r`Substitua com $U=\frac12m\omega^2x^2$.`, [r`$\psi''=\left(\frac{m^2\omega^2x^2}{\hbar^2}-\frac{m\omega}{\hbar}\right)\psi$.`, r`O termo em $x^2$ cancela com $U$; sobra $E=\frac12\hbar\omega$.`], r`$E_0=\frac12\hbar\omega$`),
      ex(r`Caixa tridimensional cúbica: degenerescência do primeiro estado excitado.`, r`$E\propto n_x^2+n_y^2+n_z^2$.`, [r`$(2,1,1)$, $(1,2,1)$, $(1,1,2)$.`], r`$3$`),
      ex(r`Por que estados de energia são quantizados num poço, mas não para uma partícula livre?`, r`Condições de contorno.`, [r`No poço, a função de onda precisa se anular (ou decair) nas bordas: só certos $\lambda$ cabem.`], r`O confinamento impõe condições de contorno`),
      ex(r`Decaimento alfa: por que meias-vidas variam de microssegundos a bilhões de anos?`, r`Tunelamento exponencial.`, [r`A alfa atravessa a barreira de Coulomb por tunelamento; pequenas mudanças de energia mudam muito o expoente.`], r`A probabilidade de tunelamento é exponencialmente sensível à energia`),
      ex(r`Valor esperado de $x$ para qualquer $\psi_n$ da caixa.`, r`$|\psi_n|^2$ simétrico em torno de $L/2$.`, [r`$\langle x\rangle=\int_0^Lx|\psi_n|^2dx=\frac L2$.`], r`$L/2$`),
    ],
  ],
  moreTopics: [],
};
