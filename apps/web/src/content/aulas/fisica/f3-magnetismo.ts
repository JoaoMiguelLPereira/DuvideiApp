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
          text: r`O campo magnético é estranho comparado ao elétrico: ele **ignora cargas paradas**. Só empurra carga em movimento, e empurra **de lado**, perpendicular tanto à velocidade quanto ao campo. Por isso aparece um produto vetorial na fórmula.`,
        },
        {
          type: "formula",
          title: "Força de Lorentz",
          text: r`$$\vec F=q\vec v\times\vec B,\qquad F=|q|vB\sin\theta,\qquad \vec F=q(\vec E+\vec v\times\vec B)$$ Unidade de $B$: tesla ($1$ T $=1$ N/(A·m)). A força é perpendicular à velocidade: não muda a energia cinética.`,
        },
        {
          type: "list",
          items: [
            r`**Regra da mão direita** (para carga **positiva**): dedos apontam para $\vec v$, dobre-os na direção de $\vec B$; o polegar dá $\vec F$. Ou use $\hat i\times\hat j=\hat k$, $\hat j\times\hat k=\hat i$, $\hat k\times\hat i=\hat j$.`,
            r`**Carga negativa:** faça a regra normalmente e **inverta** o resultado.`,
            r`$\theta=0°$ ou $180°$ (velocidade paralela ao campo): força **zero**. $\theta=90°$: força máxima.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** a força magnética **nunca** muda o módulo da velocidade, só a direção. Por isso ela não realiza trabalho e a energia cinética fica constante. Se um problema pergunta "quanto a carga acelerou pelo campo magnético", a resposta para o módulo da velocidade é: nada.`,
        },
      ],
    },
    {
      id: "circular",
      title: "Carga em campo uniforme: círculos",
      blocks: [
        {
          type: "text",
          text: r`Força sempre perpendicular à velocidade e de módulo constante é exatamente a receita do movimento circular uniforme. A força magnética faz o papel de força centrípeta: $|q|vB=\frac{mv^2}{r}$. Daí sai tudo:`,
        },
        {
          type: "formula",
          title: "Movimento circular",
          text: r`$$r=\frac{mv}{|q|B},\qquad T=\frac{2\pi m}{|q|B},\qquad \omega_c=\frac{|q|B}{m}$$ O período não depende da velocidade (princípio do cíclotron).`,
        },
        {
          type: "text",
          text: r`Se a velocidade tem uma componente **paralela** ao campo, essa parte não sente força e segue reta: a trajetória vira uma **hélice** (círculo + avanço).`,
        },
        {
          type: "example",
          statement: r`Próton a $10^6$ m/s perpendicular a $B=0{,}5$ T. Raio da órbita?`,
          steps: [r`$r=\frac{1{,}67\times10^{-27}\cdot10^6}{1{,}6\times10^{-19}\cdot0{,}5}$.`],
          answer: r`$\approx2{,}1$ cm`,
        },
        {
          type: "text",
          text: r`**Seletor de velocidades:** com $\vec E$ e $\vec B$ cruzados, a força elétrica $qE$ e a magnética $qvB$ se cancelam só para $v=E/B$. Partículas com essa velocidade passam reto; as outras desviam.`,
        },
      ],
    },
    {
      id: "fios",
      title: "Fios e espiras",
      blocks: [
        {
          type: "formula",
          title: "Fios e espiras",
          text: r`$$\vec F=i\vec L\times\vec B,\qquad \vec\mu=NiA\hat n,\qquad \vec\tau=\vec\mu\times\vec B,\qquad U=-\vec\mu\cdot\vec B$$`,
        },
        {
          type: "text",
          text: r`Um fio com corrente é um monte de cargas se movendo, então sente força: $F=iLB\sin\theta$, com $\vec L$ no sentido da corrente. Numa **espira** em campo uniforme, as forças nos lados opostos se cancelam (força total zero), mas formam um **binário** que gira a espira até alinhar $\vec\mu$ com $\vec B$. É o princípio do motor elétrico.`,
        },
        {
          type: "warning",
          text: r`O sentido de $\vec\mu$ vem da mão direita: dedos curvados no sentido da corrente, o polegar aponta $\hat n$. Torque máximo quando $\vec\mu\perp\vec B$; zero quando alinhados.`,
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
      title: "Correntes criam campo magnético",
      blocks: [
        {
          type: "text",
          text: r`Na aula anterior o campo agia sobre correntes; aqui as correntes **criam** o campo. Biot-Savart é o "Coulomb do magnetismo": cada pedacinho de fio $d\vec l$ cria um pedacinho de campo, que cai com $1/r^2$. A diferença é o produto vetorial: o campo não aponta para o fio, ele **gira em volta** dele.`,
        },
        {
          type: "formula",
          title: "Lei de Biot-Savart",
          text: r`$$d\vec B=\frac{\mu_0}{4\pi}\frac{i\,d\vec l\times\hat r}{r^2},\qquad \mu_0=4\pi\times10^{-7}\ \text{T·m/A}$$`,
        },
        {
          type: "list",
          items: [
            r`**Mão direita para fios:** polegar no sentido da corrente, os dedos curvados mostram o sentido das linhas de campo (círculos em volta do fio).`,
            r`Pedaços de fio **alinhados** com o ponto ($d\vec l\parallel\hat r$) não contribuem: o produto vetorial é zero.`,
            r`Atalho numérico: $\frac{\mu_0}{2\pi}=2\times10^{-7}$ e $\frac{\mu_0}{4\pi}=10^{-7}$.`,
          ],
        },
      ],
    },
    {
      id: "resultados",
      title: "Resultados que você precisa saber",
      blocks: [
        {
          type: "list",
          items: [
            r`**Fio reto infinito:** $B=\frac{\mu_0i}{2\pi r}$, em círculos (regra da mão direita).`,
            r`**Centro de espira circular:** $B=\frac{\mu_0i}{2R}$; no eixo: $B=\frac{\mu_0iR^2}{2(R^2+z^2)^{3/2}}$.`,
            r`**Arco** de ângulo $\phi$, no centro: $B=\frac{\mu_0i\phi}{4\pi R}$.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** fio é $2\pi r$ no denominador; espira é $2R$ (sem $\pi$). Não troque! E o arco precisa de $\phi$ em **radianos**: com $\phi=2\pi$ ele volta à espira inteira, com $\phi=\pi$ dá metade. Com vários fios, determine o **sentido** de cada campo pela mão direita antes de somar.`,
        },
        {
          type: "example",
          statement: r`Fio longo com $10$ A. Campo a $5$ cm?`,
          steps: [r`$B=\frac{4\pi\times10^{-7}\cdot10}{2\pi\cdot0{,}05}=\frac{2\times10^{-6}}{0{,}05}$.`],
          answer: r`$4\times10^{-5}$ T (próximo do campo da Terra)`,
        },
      ],
    },
    {
      id: "forca",
      title: "Força entre fios",
      blocks: [
        {
          type: "formula",
          title: "Força entre fios paralelos",
          text: r`$$\frac FL=\frac{\mu_0i_1i_2}{2\pi d}$$ Correntes no mesmo sentido se atraem; opostas se repelem.`,
        },
        {
          type: "text",
          text: r`De onde vem: o fio 1 cria campo $\frac{\mu_0i_1}{2\pi d}$ no fio 2, que sente $F=i_2LB$. Repare que é o **contrário** das cargas: correntes "iguais" (mesmo sentido) se **atraem**.`,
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
          text: r`Gauss trocava uma integral difícil por uma conta simples quando havia simetria. Ampère faz o mesmo para o campo magnético, mas com uma **curva fechada** em vez de superfície fechada: você "anda" em volta das correntes somando $\vec B\cdot d\vec l$.`,
        },
        {
          type: "formula",
          title: "Lei de Ampère",
          text: r`$$\oint\vec B\cdot d\vec l=\mu_0i_{env}$$ Só a corrente que atravessa a curva conta. Útil quando $B$ é constante e tangente (ou perpendicular) ao longo da curva.`,
        },
        {
          type: "list",
          items: [
            r`**Roteiro:** (1) pela simetria, descubra a forma das linhas de campo; (2) escolha a curva amperiana seguindo essas linhas (onde $B$ é constante); (3) a integral vira $B\cdot(\text{comprimento})$; (4) conte a corrente que **atravessa** a curva; (5) isole $B$.`,
            r`**Sinal da corrente:** com os dedos da mão direita no sentido em que você percorre a curva, correntes no sentido do polegar contam $+$, opostas contam $-$.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** circulação zero **não** quer dizer campo zero. Correntes fora da curva mexem em $B$, mas não na circulação. E igual a Gauss: a lei vale sempre, mas só **calcula** $B$ quando há simetria. Espira circular e segmento finito não têm: use Biot-Savart.`,
        },
      ],
    },
    {
      id: "resultados",
      title: "Resultados clássicos",
      blocks: [
        {
          type: "list",
          items: [
            r`**Fio grosso uniforme** (raio $R$): fora, $B=\frac{\mu_0i}{2\pi r}$; dentro, $B=\frac{\mu_0ir}{2\pi R^2}$.`,
            r`**Solenoide ideal:** $B=\mu_0ni$ dentro (uniforme), zero fora; $n$ é espiras por metro.`,
            r`**Toroide:** $B=\frac{\mu_0Ni}{2\pi r}$ dentro, zero fora.`,
          ],
        },
        {
          type: "text",
          text: r`Dentro do fio grosso o campo cresce **linearmente**: a curva de raio $r$ só envolve a fração $\frac{r^2}{R^2}$ da corrente. É a mesma história da esfera maciça em Gauss.`,
        },
        {
          type: "warning",
          text: r`No solenoide, $n$ é espiras **por metro** ($n=N/\ell$), não o total. Fique atento: o campo dentro **não depende** do raio do solenoide nem da posição lá dentro.`,
        },
        {
          type: "example",
          statement: r`Solenoide de $30$ cm com $600$ espiras e $2$ A. Campo dentro?`,
          steps: [r`$n=2000$ espiras/m.`, r`$B=4\pi\times10^{-7}\cdot2000\cdot2$.`],
          answer: r`$\approx5\times10^{-3}$ T`,
        },
      ],
    },
    {
      id: "maxwell",
      title: "Corrente de deslocamento",
      blocks: [
        {
          type: "text",
          text: r`Enquanto um capacitor carrega, passa corrente nos fios, mas não entre as placas. Maxwell percebeu que o campo elétrico **variando** entre as placas faz o papel de corrente: $i_d=\varepsilon_0\frac{d\Phi_E}{dt}$. Com isso, a lei completa é $\oint\vec B\cdot d\vec l=\mu_0(i+i_d)$, e é ela que leva às ondas eletromagnéticas.`,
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
      title: "Fluxo que varia gera tensão",
      blocks: [
        {
          type: "text",
          text: r`Faraday descobriu que **mudar** o campo magnético que atravessa uma espira faz aparecer uma tensão nela, mesmo sem bateria. O que importa não é ter campo, é o **fluxo variar**. Ímã parado dentro da bobina: nada. Ímã entrando ou saindo: corrente.`,
        },
        {
          type: "formula",
          title: "Lei de Faraday",
          text: r`$$\Phi_B=\int\vec B\cdot d\vec A,\qquad \varepsilon=-N\frac{d\Phi_B}{dt}$$ Unidade de fluxo: weber ($1$ Wb $=1$ T·m²).`,
        },
        {
          type: "list",
          items: [
            r`Com campo uniforme: $\Phi_B=BA\cos\theta$, com $\theta$ entre $\vec B$ e a normal da espira.`,
            r`**Três jeitos de variar o fluxo:** mudar $B$ (ímã se aproximando), mudar $A$ (barra deslizando, espira deformando) ou mudar $\theta$ (espira girando, o gerador).`,
            r`Com $N$ espiras, cada uma contribui com a mesma fem: multiplique por $N$.`,
          ],
        },
      ],
    },
    {
      id: "lenz",
      title: "Lei de Lenz: o sentido",
      blocks: [
        {
          type: "text",
          text: r`**Lei de Lenz** (o sinal de menos): a corrente induzida cria um campo que **se opõe à variação** do fluxo. Se o fluxo aumenta, o campo induzido aponta contra; se diminui, a favor.`,
        },
        {
          type: "list",
          items: [
            r`**Passo 1:** qual o sentido do campo externo através da espira?`,
            r`**Passo 2:** o fluxo está **aumentando** ou **diminuindo**?`,
            r`**Passo 3:** aumentando ⟹ campo induzido **oposto** ao externo. Diminuindo ⟹ campo induzido **no mesmo sentido**.`,
            r`**Passo 4:** mão direita: polegar no sentido do campo induzido, os dedos dão o sentido da corrente.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** o campo induzido **não** é sempre oposto ao campo do ímã. Ele se opõe à **variação**. Ímã se afastando (fluxo diminuindo): o campo induzido tenta **manter** o fluxo, então aponta a favor. A natureza é "preguiçosa": sempre resiste à mudança. Se não fosse assim, a energia não se conservaria.`,
        },
      ],
    },
    {
      id: "movimento",
      title: "Fem de movimento e geradores",
      blocks: [
        {
          type: "formula",
          title: "Fem de movimento e gerador",
          text: r`$$\varepsilon=BLv\ \text{(barra deslizando)},\qquad \varepsilon=NBA\omega\sin\omega t\ \text{(bobina girando)}$$`,
        },
        {
          type: "text",
          text: r`Na barra, a área do circuito cresce $Lv$ por segundo, daí $\varepsilon=BLv$. A corrente induzida na barra sente uma força $iLB$ que **freia** o movimento (Lenz de novo): para manter a velocidade, alguém precisa empurrar, e esse trabalho vira calor no resistor.`,
        },
        {
          type: "example",
          statement: r`Barra de $0{,}5$ m desliza a $4$ m/s sobre trilhos num campo de $0{,}2$ T, com resistência total de $2$ Ω. Fem, corrente e força para manter a velocidade.`,
          steps: [r`$\varepsilon=0{,}2\cdot0{,}5\cdot4=0{,}4$ V.`, r`$i=0{,}2$ A; $F=iLB=0{,}2\cdot0{,}5\cdot0{,}2$.`],
          answer: r`$0{,}4$ V, $0{,}2$ A e $0{,}02$ N`,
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
          text: r`Uma bobina com corrente cria campo dentro de si mesma. Se a corrente muda, o fluxo **dela própria** muda, e Faraday + Lenz induzem uma fem que **se opõe à mudança da corrente**. O indutor é como a inércia da massa: ele não impede a corrente, impede que ela **mude** rápido.`,
        },
        {
          type: "formula",
          title: "Indutância e fem",
          text: r`$$L=\frac{N\Phi}{i},\qquad \varepsilon=-L\frac{di}{dt},\qquad L_{solenoide}=\mu_0n^2A\ell$$ Unidade: henry (H). Indutância mútua: $\varepsilon_2=-M\frac{di_1}{dt}$.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** corrente **constante** no indutor ⟹ fem **zero**, por maior que seja a corrente. O que importa é $\frac{di}{dt}$. Por isso, em corrente contínua no regime final, o indutor vira um simples **fio**. Na **indutância mútua**, a corrente de uma bobina induz fem na outra: é o transformador.`,
        },
      ],
    },
    {
      id: "energia",
      title: "Energia e circuitos",
      blocks: [
        {
          type: "formula",
          title: "Energia magnética",
          text: r`$$U=\frac12Li^2,\qquad u_B=\frac{B^2}{2\mu_0}$$`,
        },
        {
          type: "text",
          text: r`Compare com o capacitor: $\frac12CV^2$ guardado no campo **elétrico**; aqui, $\frac12Li^2$ guardado no campo **magnético**. Mesma estrutura, mesma ideia.`,
        },
        {
          type: "formula",
          title: "Circuitos RL e LC",
          text: r`$$\text{RL: } i=\frac{\varepsilon}{R}(1-e^{-t/\tau}),\ \tau=\frac LR,\qquad \text{LC: } \omega=\frac{1}{\sqrt{LC}}$$ No LC, a energia oscila entre o capacitor e o indutor.`,
        },
        {
          type: "list",
          items: [
            r`**RL ao ligar:** no instante inicial o indutor age como **circuito aberto** (corrente zero, toda a tensão nele); no final, como **fio** ($i=\varepsilon/R$). É o oposto do capacitor.`,
            r`**LC:** capacitor carregado descarrega pelo indutor, que "embala" a corrente e recarrega o capacitor com polaridade invertida. É um massa-mola elétrico: $L$ faz o papel da massa e $1/C$ o da constante da mola.`,
            r`**Transformador ideal:** $\frac{V_2}{V_1}=\frac{N_2}{N_1}$ e a potência se conserva: se a tensão sobe, a corrente desce na mesma proporção.`,
          ],
        },
        {
          type: "example",
          statement: r`Indutor de $0{,}5$ H e resistor de $10$ Ω ligados a $20$ V. Constante de tempo, corrente final e energia final.`,
          steps: [r`$\tau=0{,}05$ s; $i_f=2$ A.`, r`$U=\frac12\cdot0{,}5\cdot4$.`],
          answer: r`$\tau=50$ ms, $i=2$ A e $U=1$ J`,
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
      title: "Resistência que depende da frequência",
      blocks: [
        {
          type: "text",
          text: r`Em corrente alternada, a tensão oscila como $V_{max}\sin\omega t$. Capacitores e indutores passam a "resistir" à corrente, mas de um jeito que depende da frequência. Essa oposição se chama **reatância** e se mede em ohms.`,
        },
        {
          type: "list",
          items: [
            r`**Indutor** ($X_L=\omega L$): odeia mudança rápida de corrente. Frequência alta ⟹ $X_L$ grande. Em CC ($\omega=0$), vira fio.`,
            r`**Capacitor** ($X_C=\frac{1}{\omega C}$): em frequência alta, carrega e descarrega antes de "encher": deixa passar. Frequência baixa ⟹ $X_C$ grande. Em CC, bloqueia.`,
            r`**Resistor:** não depende da frequência, e tensão e corrente andam juntas (em fase).`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** não dá para somar $R+X_L+X_C$ direto. Tensão e corrente estão **defasadas** $90°$ no indutor e no capacitor, então as tensões são como vetores em direções diferentes. $X_L$ e $X_C$ estão em sentidos opostos (se subtraem), e o resultado fica perpendicular a $R$: daí o Pitágoras da impedância.`,
        },
      ],
    },
    {
      id: "rlc",
      title: "RLC série",
      blocks: [
        {
          type: "formula",
          title: "Reatâncias e impedância",
          text: r`$$X_L=\omega L,\qquad X_C=\frac{1}{\omega C},\qquad Z=\sqrt{R^2+(X_L-X_C)^2},\qquad \tan\phi=\frac{X_L-X_C}{R}$$ $I_{max}=\frac{V_{max}}{Z}$. No indutor a tensão adianta $90°$ da corrente; no capacitor, atrasa $90°$.`,
        },
        {
          type: "text",
          text: r`**Roteiro do RLC série:** (1) calcule $\omega=2\pi f$; (2) calcule $X_L$ e $X_C$; (3) $Z$ por Pitágoras; (4) $I=V/Z$ (eficaz com eficaz, pico com pico); (5) $\cos\phi=R/Z$; (6) potência. Se $X_L>X_C$, o circuito é "indutivo" (corrente atrasada); se $X_C>X_L$, "capacitivo".`,
        },
        {
          type: "text",
          text: r`**Ressonância:** $X_L=X_C$, isto é, $\omega_0=\frac1{\sqrt{LC}}$. A impedância é mínima ($Z=R$), a corrente é máxima e fica em fase com a tensão.`,
        },
      ],
    },
    {
      id: "potencia",
      title: "Valores eficazes e potência",
      blocks: [
        {
          type: "formula",
          title: "Valores eficazes e potência",
          text: r`$$V_{ef}=\frac{V_{max}}{\sqrt2},\qquad P_m=V_{ef}I_{ef}\cos\phi=I_{ef}^2R$$ $\cos\phi$ é o fator de potência.`,
        },
        {
          type: "warning",
          text: r`Os "$127$ V" e "$220$ V" da tomada são valores **eficazes**: o pico é $\sqrt2$ vezes maior. E **só o resistor consome** energia em média: capacitor e indutor puros pegam energia num quarto de ciclo e devolvem no outro. Por isso $P_m=I_{ef}^2R$, e o fator $\cos\phi$ mede quanto da "potência aparente" $VI$ vira trabalho de verdade.`,
        },
        {
          type: "example",
          statement: r`RLC série: $R=40$ Ω, $X_L=80$ Ω, $X_C=50$ Ω, $V_{ef}=100$ V. Impedância, corrente e potência.`,
          steps: [r`$Z=\sqrt{1600+900}=50$ Ω.`, r`$I_{ef}=2$ A; $\cos\phi=\frac{40}{50}=0{,}8$.`, r`$P=100\cdot2\cdot0{,}8$.`],
          answer: r`$Z=50$ Ω, $I=2$ A, $P=160$ W`,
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
