import { ex, r } from "../algebra-linear/helpers";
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
      title: "Força magnética",
      blocks: [
        {
          type: "formula",
          title: "Força de Lorentz",
          text: r`$$\vec F=q\vec v\times\vec B,\qquad F=|q|vB\sin\theta,\qquad \vec F=q(\vec E+\vec v\times\vec B)$$ Unidade de $B$: tesla ($1$ T $=1$ N/(A·m)). A força é perpendicular à velocidade: não muda a energia cinética.`,
        },
        {
          type: "formula",
          title: "Movimento circular",
          text: r`$$r=\frac{mv}{|q|B},\qquad T=\frac{2\pi m}{|q|B},\qquad \omega_c=\frac{|q|B}{m}$$ O período não depende da velocidade (princípio do cíclotron).`,
        },
        {
          type: "formula",
          title: "Fios e espiras",
          text: r`$$\vec F=i\vec L\times\vec B,\qquad \vec\mu=NiA\hat n,\qquad \vec\tau=\vec\mu\times\vec B,\qquad U=-\vec\mu\cdot\vec B$$`,
        },
        {
          type: "example",
          statement: r`Próton a $10^6$ m/s perpendicular a $B=0{,}5$ T. Raio da órbita?`,
          steps: [r`$r=\frac{1{,}67\times10^{-27}\cdot10^6}{1{,}6\times10^{-19}\cdot0{,}5}$.`],
          answer: r`$\approx2{,}1$ cm`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Carga de $2\,\mu$C a $500$ m/s perpendicular a $B=0{,}4$ T. Força?`, r`$qvB$.`, [r`$2\times10^{-6}\cdot500\cdot0{,}4$.`], r`$4\times10^{-4}$ N`),
      ex(r`Carga se movendo paralela a $\vec B$. Força?`, r`$\sin0°$.`, [r`Zero.`], r`Zero`),
      ex(r`Fio de $0{,}5$ m com $2$ A perpendicular a $B=0{,}3$ T. Força?`, r`$iLB$.`, [r`$0{,}3$.`], r`$0{,}3$ N`),
      ex(r`A força magnética realiza trabalho sobre a carga?`, r`Perpendicular à velocidade.`, [r`Não.`], r`Não`),
      ex(r`Espira de $0{,}01$ m² com $2$ A. Momento magnético?`, r`$iA$.`, [r`$0{,}02$.`], r`$0{,}02$ A·m²`),
    ],
    [
      ex(r`$\vec v=2\times10^5\hat i$ m/s, $\vec B=0{,}1\hat j$ T, elétron. Força?`, r`$q\vec v\times\vec B$ com $q<0$.`, [r`$\hat i\times\hat j=\hat k$; $-1{,}6\times10^{-19}\cdot2\times10^4$.`], r`$-3{,}2\times10^{-15}\hat k$ N`),
      ex(r`Período de um elétron em $B=0{,}01$ T.`, r`$\frac{2\pi m}{eB}$.`, [r`$\frac{2\pi\cdot9{,}11\times10^{-31}}{1{,}6\times10^{-21}}$.`], r`$\approx3{,}6$ ns`),
      ex(r`Seletor de velocidades com $E=10^4$ V/m e $B=0{,}02$ T. Que velocidade passa reto?`, r`$qE=qvB$.`, [r`$\frac{10^4}{0{,}02}$.`], r`$5\times10^5$ m/s`),
      ex(r`Bobina de $100$ espiras de $2$ cm² com $0{,}5$ A em $B=0{,}2$ T. Torque máximo?`, r`$NiAB$.`, [r`$100\cdot0{,}5\cdot2\times10^{-4}\cdot0{,}2$.`], r`$2\times10^{-3}$ N·m`),
      ex(r`Fio horizontal de $50$ g e $1$ m flutua num campo horizontal de $0{,}5$ T. Corrente ($g=10$)?`, r`$iLB=mg$.`, [r`$\frac{0{,}5}{0{,}5}$.`], r`$1$ A`),
    ],
    [
      ex(r`Espectrômetro de massa: íons acelerados por $1000$ V entram em $B=0{,}1$ T. Raio para um íon de carga $e$ e massa $20$ u ($1$ u $=1{,}66\times10^{-27}$ kg)?`, r`$r=\frac1B\sqrt{\frac{2mV}{q}}$.`, [r`$\frac{1}{0{,}1}\sqrt{\frac{2\cdot3{,}32\times10^{-26}\cdot1000}{1{,}6\times10^{-19}}}=10\sqrt{4{,}15\times10^{-4}}$.`], r`$\approx0{,}20$ m`),
      ex(r`Cíclotron com $B=1$ T e raio $0{,}5$ m acelera prótons. Energia final?`, r`$v=\frac{qBR}{m}$.`, [r`$K=\frac{q^2B^2R^2}{2m}=\frac{2{,}56\times10^{-38}\cdot0{,}25}{3{,}34\times10^{-27}}$.`], r`$\approx1{,}9\times10^{-12}$ J ($\approx12$ MeV)`),
      ex(r`Carga entra a $30°$ com o campo uniforme. Qual a trajetória e o passo da hélice?`, r`Componente paralela não sente força.`, [r`Hélice; passo $=v\cos30°\cdot T$.`], r`Hélice com passo $p=v\cos30°\frac{2\pi m}{qB}$`),
      ex(r`Força num fio semicircular de raio $R$ com corrente $i$ num campo perpendicular ao plano.`, r`Equivale ao fio reto entre as pontas.`, [r`$F=i(2R)B$.`], r`$2iRB$`),
      ex(r`Efeito Hall: fita de $1$ mm de espessura, $i=2$ A, $B=1$ T, $n=8{,}5\times10^{28}$. Tensão Hall?`, r`$V_H=\frac{iB}{net}$.`, [r`$\frac{2}{8{,}5\times10^{28}\cdot1{,}6\times10^{-19}\cdot10^{-3}}$.`], r`$\approx0{,}15\,\mu$V`),
    ],
    [
      ex(r`Mostre que uma espira em campo uniforme não sofre força resultante.`, r`$\oint d\vec L=\vec0$.`, [r`$\vec F=i\left(\oint d\vec L\right)\times\vec B=\vec0$.`], r`Força resultante nula (só torque)`),
      ex(r`Espira de momento $\mu$ e inércia $I$ oscila em torno do alinhamento com $B$. Período?`, r`$\tau=-\mu B\theta$.`, [r`$I\ddot\theta=-\mu B\theta$.`], r`$2\pi\sqrt{I/(\mu B)}$`),
      ex(r`Cargas em campos $\vec E$ e $\vec B$ cruzados partindo do repouso: qual a trajetória?`, r`Velocidade de deriva $E/B$.`, [r`Combinação de deriva uniforme com movimento circular.`], r`Cicloide, avançando a $E/B$ na direção de $\vec E\times\vec B$`),
      ex(r`Por que partículas carregadas ficam presas no campo magnético da Terra (cinturões de Van Allen)?`, r`Espiral e espelho magnético.`, [r`Espiralam em torno das linhas; perto dos polos o campo aumenta e as reflete de volta.`], r`Giram em torno das linhas e são refletidas onde o campo se intensifica`),
      ex(r`Raio de um elétron de $1$ MeV num campo de $0{,}1$ T (use $p=\sqrt{K^2+2Kmc^2}/c$).`, r`$mc^2=0{,}511$ MeV.`, [r`$pc=\sqrt{1+1{,}022}=1{,}422$ MeV; $p=7{,}6\times10^{-22}$ kg·m/s.`, r`$r=\frac{p}{eB}$.`], r`$\approx4{,}7$ cm`),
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
      title: "Biot-Savart",
      blocks: [
        {
          type: "formula",
          title: "Lei de Biot-Savart",
          text: r`$$d\vec B=\frac{\mu_0}{4\pi}\frac{i\,d\vec l\times\hat r}{r^2},\qquad \mu_0=4\pi\times10^{-7}\ \text{T·m/A}$$`,
        },
        {
          type: "list",
          items: [
            r`**Fio reto infinito:** $B=\frac{\mu_0i}{2\pi r}$, em círculos (regra da mão direita).`,
            r`**Centro de espira circular:** $B=\frac{\mu_0i}{2R}$; no eixo: $B=\frac{\mu_0iR^2}{2(R^2+z^2)^{3/2}}$.`,
            r`**Arco** de ângulo $\phi$, no centro: $B=\frac{\mu_0i\phi}{4\pi R}$.`,
          ],
        },
        {
          type: "formula",
          title: "Força entre fios paralelos",
          text: r`$$\frac FL=\frac{\mu_0i_1i_2}{2\pi d}$$ Correntes no mesmo sentido se atraem; opostas se repelem.`,
        },
        {
          type: "example",
          statement: r`Fio longo com $10$ A. Campo a $5$ cm?`,
          steps: [r`$B=\frac{4\pi\times10^{-7}\cdot10}{2\pi\cdot0{,}05}=\frac{2\times10^{-6}}{0{,}05}$.`],
          answer: r`$4\times10^{-5}$ T (próximo do campo da Terra)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Campo a $2$ cm de um fio com $5$ A.`, r`$\frac{\mu_0i}{2\pi r}$.`, [r`$\frac{2\times10^{-7}\cdot5}{0{,}02}$.`], r`$5\times10^{-5}$ T`),
      ex(r`Centro de uma espira de raio $10$ cm com $2$ A.`, r`$\frac{\mu_0i}{2R}$.`, [r`$\frac{4\pi\times10^{-7}\cdot2}{0{,}2}$.`], r`$\approx1{,}26\times10^{-5}$ T`),
      ex(r`Fios paralelos com correntes no mesmo sentido: atraem ou repelem?`, r`Regra.`, [r`Atraem.`], r`Atraem`),
      ex(r`Distância ao fio dobra: campo?`, r`$1/r$.`, [r`Metade.`], r`Cai pela metade`),
      ex(r`Bobina chata de $50$ espiras, raio $5$ cm, $1$ A. Campo no centro?`, r`$N\frac{\mu_0i}{2R}$.`, [r`$50\cdot\frac{4\pi\times10^{-7}}{0{,}1}$.`], r`$\approx6{,}3\times10^{-4}$ T`),
    ],
    [
      ex(r`Dois fios de $1$ m a $1$ m com $1$ A cada. Força?`, r`$\frac{\mu_0i^2}{2\pi d}$.`, [r`$2\times10^{-7}$.`], r`$2\times10^{-7}$ N (antiga definição do ampère)`),
      ex(r`Dois fios paralelos a $10$ cm com $5$ A em sentidos opostos. Campo no meio?`, r`Os campos se somam no meio.`, [r`$2\cdot\frac{2\times10^{-7}\cdot5}{0{,}05}$.`], r`$4\times10^{-5}$ T`),
      ex(r`Semicírculo de raio $R$ com corrente $i$. Campo no centro?`, r`Arco de $\pi$.`, [r`$\frac{\mu_0i\pi}{4\pi R}$.`], r`$\frac{\mu_0i}{4R}$`),
      ex(r`Campo no eixo de uma espira ($R=5$ cm, $i=2$ A) a $z=5$ cm.`, r`$\frac{\mu_0iR^2}{2(R^2+z^2)^{3/2}}$.`, [r`$\frac{4\pi\times10^{-7}\cdot2\cdot0{,}0025}{2\cdot(0{,}005)^{1{,}5}}=\frac{6{,}28\times10^{-9}}{7{,}07\times10^{-4}}$.`], r`$\approx8{,}9\times10^{-6}$ T`),
      ex(r`Fio infinito dobrado em "L" no ponto P (canto). Campo num ponto a $d$ do canto, na continuação de um dos ramos?`, r`O ramo alinhado não contribui; o outro é semi-infinito.`, [r`$B=\frac{\mu_0i}{4\pi d}$.`], r`$\frac{\mu_0i}{4\pi d}$`),
    ],
    [
      ex(r`Campo no centro de um quadrado de lado $a$ com corrente $i$.`, r`Quatro segmentos finitos: $B=\frac{\mu_0i}{4\pi s}(\sin\theta_1+\sin\theta_2)$.`, [r`Cada lado a $s=a/2$ com $45°$: $\frac{\mu_0i}{4\pi(a/2)}\sqrt2$.`, r`Vezes $4$.`], r`$B=\frac{2\sqrt2\,\mu_0i}{\pi a}$`),
      ex(r`Deduza o campo de um fio infinito por Biot-Savart.`, r`$dB=\frac{\mu_0i}{4\pi}\frac{d\,dx}{(x^2+d^2)^{3/2}}$.`, [r`$\int_{-\infty}^\infty\frac{d\,dx}{(x^2+d^2)^{3/2}}=\frac2d$.`], r`$B=\frac{\mu_0i}{2\pi d}$`),
      ex(r`Bobinas de Helmholtz (raio $R$, separadas por $R$, $N$ espiras, $i$). Campo no meio?`, r`Cada uma a $z=R/2$.`, [r`$2N\frac{\mu_0iR^2}{2(5R^2/4)^{3/2}}$.`], r`$B=\left(\frac45\right)^{3/2}\frac{\mu_0Ni}{R}\approx0{,}716\frac{\mu_0Ni}{R}$`),
      ex(r`Dois fios paralelos a $d$ com $i$ e $2i$ no mesmo sentido. Onde o campo é nulo?`, r`Entre eles: $\frac{i}{x}=\frac{2i}{d-x}$.`, [r`$d-x=2x$.`], r`A $d/3$ do fio com $i$`),
      ex(r`Disco de carga $Q$ e raio $R$ girando a $\omega$. Campo no centro.`, r`Anéis com corrente $di=\frac{\omega}{2\pi}\sigma2\pi r\,dr$.`, [r`$dB=\frac{\mu_0di}{2r}=\frac{\mu_0\omega\sigma}{2}dr$.`], r`$B=\frac{\mu_0\omega\sigma R}{2}=\frac{\mu_0\omega Q}{2\pi R}$`),
    ],
    [
      ex(r`Longe de uma espira, mostre que o campo no eixo é $\frac{\mu_0}{2\pi}\frac{\mu}{z^3}$.`, r`$z\gg R$.`, [r`$\frac{\mu_0iR^2}{2z^3}=\frac{\mu_0}{2\pi}\frac{i\pi R^2}{z^3}$.`], r`Como um dipolo magnético`),
      ex(r`Corrente de $1$ A num fio a $1$ m de uma bússola; o campo da Terra é $2\times10^{-5}$ T horizontal. Quanto a agulha desvia (fio perpendicular ao campo da Terra)?`, r`$\tan\theta=\frac{B_{fio}}{B_T}$.`, [r`$B=2\times10^{-7}$ T; $\tan\theta=0{,}01$.`], r`$\approx0{,}57°$`),
      ex(r`Uma carga $q$ a $v$ produz em $\vec r$ o campo $\frac{\mu_0}{4\pi}\frac{q\vec v\times\hat r}{r^2}$. Campo de um próton a $10^6$ m/s a $1$ mm, perpendicular.`, r`Substitua.`, [r`$10^{-7}\cdot\frac{1{,}6\times10^{-19}\cdot10^6}{10^{-6}}$.`], r`$1{,}6\times10^{-14}$ T`),
      ex(r`Força entre dois fios de alta tensão a $1$ m com $1000$ A em sentidos opostos, por metro.`, r`$\frac{\mu_0i^2}{2\pi d}$.`, [r`$2\times10^{-7}\cdot10^6$.`], r`$0{,}2$ N/m (repulsão)`),
      ex(r`Espira circular com $i$ e outra coaxial muito longe ($z\gg R$). Força entre elas?`, r`$F=\nabla(\mu\cdot B)$, $B\propto z^{-3}$.`, [r`$F=\mu_2\frac{dB}{dz}=\frac{3\mu_0\mu_1\mu_2}{2\pi z^4}$.`], r`$F\propto1/z^4$`),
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
      title: "Lei de Ampère",
      blocks: [
        {
          type: "formula",
          title: "Lei de Ampère",
          text: r`$$\oint\vec B\cdot d\vec l=\mu_0i_{env}$$ Só a corrente que atravessa a curva conta. Útil quando $B$ é constante e tangente (ou perpendicular) ao longo da curva.`,
        },
        {
          type: "list",
          items: [
            r`**Fio grosso uniforme** (raio $R$): fora, $B=\frac{\mu_0i}{2\pi r}$; dentro, $B=\frac{\mu_0ir}{2\pi R^2}$.`,
            r`**Solenoide ideal:** $B=\mu_0ni$ dentro (uniforme), zero fora; $n$ é espiras por metro.`,
            r`**Toroide:** $B=\frac{\mu_0Ni}{2\pi r}$ dentro, zero fora.`,
          ],
        },
        {
          type: "example",
          statement: r`Solenoide de $30$ cm com $600$ espiras e $2$ A. Campo dentro?`,
          steps: [r`$n=2000$ espiras/m.`, r`$B=4\pi\times10^{-7}\cdot2000\cdot2$.`],
          answer: r`$\approx5\times10^{-3}$ T`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Solenoide com $1000$ espiras/m e $1$ A.`, r`$\mu_0ni$.`, [r`$4\pi\times10^{-4}$.`], r`$\approx1{,}26\times10^{-3}$ T`),
      ex(r`Campo fora de um solenoide ideal.`, r`Ideal.`, [r`Zero.`], r`Zero`),
      ex(r`Circulação de $\vec B$ numa curva que envolve $3$ A e $-1$ A.`, r`$\mu_0i_{env}$.`, [r`$\mu_0\cdot2$.`], r`$\approx2{,}5\times10^{-6}$ T·m`),
      ex(r`Campo no eixo central de um fio grosso.`, r`$r=0$.`, [r`Zero.`], r`Zero`),
      ex(r`Dobrar o número de espiras de um solenoide de mesmo comprimento: campo?`, r`$n$ dobra.`, [r`Dobra.`], r`Dobra`),
    ],
    [
      ex(r`Fio de raio $2$ mm com $10$ A uniforme. Campo a $1$ mm do centro.`, r`$\frac{\mu_0ir}{2\pi R^2}$.`, [r`$\frac{2\times10^{-7}\cdot10\cdot10^{-3}}{4\times10^{-6}}$.`], r`$5\times10^{-4}$ T`),
      ex(r`Mesmo fio na superfície.`, r`$\frac{\mu_0i}{2\pi R}$.`, [r`$\frac{2\times10^{-6}}{2\times10^{-3}}$.`], r`$10^{-3}$ T (o máximo)`),
      ex(r`Toroide com $500$ espiras e $3$ A, raio médio $10$ cm.`, r`$\frac{\mu_0Ni}{2\pi r}$.`, [r`$\frac{2\times10^{-7}\cdot1500}{0{,}1}$.`], r`$3\times10^{-3}$ T`),
      ex(r`Corrente num solenoide de $2000$ espiras/m para $B=0{,}01$ T.`, r`$i=\frac{B}{\mu_0n}$.`, [r`$\frac{0{,}01}{2{,}51\times10^{-3}}$.`], r`$\approx4$ A`),
      ex(r`Por que a lei de Ampère não dá o campo de uma espira circular facilmente?`, r`Simetria.`, [r`O campo não tem módulo constante ao longo de nenhuma curva simples.`], r`Falta simetria para tirar $B$ da integral`),
    ],
    [
      ex(r`Cabo coaxial: fio interno com $i$ e casca externa com $-i$. Campo entre os condutores e fora?`, r`Ampère.`, [r`Entre: $\frac{\mu_0i}{2\pi r}$; fora: $i_{env}=0$.`], r`$\frac{\mu_0i}{2\pi r}$ entre e zero fora`),
      ex(r`Fio com $J=J_0\frac rR$. Campo dentro.`, r`$i_{env}=\int_0^rJ2\pi r'dr'$.`, [r`$i_{env}=\frac{2\pi J_0r^3}{3R}$; $B2\pi r=\mu_0i_{env}$.`], r`$B=\frac{\mu_0J_0r^2}{3R}$`),
      ex(r`Placa infinita com densidade de corrente superficial $K$ (A/m). Campo?`, r`Retângulo amperiano atravessando a placa.`, [r`$2BL=\mu_0KL$.`], r`$B=\mu_0K/2$, dos dois lados (sentidos opostos)`),
      ex(r`Prove com Ampère que o campo fora de um solenoide ideal é zero.`, r`Retângulo fora: sem corrente envolvida e campo que deve ir a zero longe.`, [r`Um retângulo totalmente fora mostra que $B$ é igual a qualquer distância; como vai a zero no infinito, é zero.`], r`$B_{fora}$ constante e nulo no infinito, logo zero`),
      ex(r`Fio cilíndrico com furo cilíndrico descentrado (corrente uniforme fora do furo). Campo no furo?`, r`Superposição: fio cheio menos o furo.`, [r`$\vec B=\frac{\mu_0J}{2}\hat z\times\vec r-\frac{\mu_0J}{2}\hat z\times(\vec r-\vec a)$.`], r`$\vec B=\frac{\mu_0J}{2}\hat z\times\vec a$: uniforme`),
    ],
    [
      ex(r`Corrente de deslocamento: carregando um capacitor de placas circulares com $i=1$ A. Corrente de deslocamento entre as placas?`, r`$i_d=\varepsilon_0\frac{d\Phi_E}{dt}$.`, [r`Igual à corrente nos fios.`], r`$1$ A`),
      ex(r`Campo magnético entre as placas circulares (raio $R$) a $r<R$ do centro.`, r`$i_d$ envolvida proporcional à área.`, [r`$B2\pi r=\mu_0i\frac{r^2}{R^2}$.`], r`$B=\frac{\mu_0ir}{2\pi R^2}$`),
      ex(r`Por que Maxwell precisou acrescentar a corrente de deslocamento?`, r`Ampère com superfícies diferentes.`, [r`Uma superfície pelo fio e outra entre as placas, com a mesma borda, davam correntes diferentes.`], r`Para a lei de Ampère valer com campos variáveis (conservação da carga)`),
      ex(r`Solenoide finito de comprimento $L$ e raio $R$: campo no centro do eixo.`, r`Some espiras: $B=\frac{\mu_0ni}{2}(\cos\theta_1-\cos\theta_2)$.`, [r`No centro, $\cos\theta=\pm\frac{L/2}{\sqrt{R^2+L^2/4}}$.`], r`$B=\mu_0ni\frac{L}{\sqrt{L^2+4R^2}}$`),
      ex(r`Campo na ponta de um solenoide longo.`, r`Metade de um infinito.`, [r`Na ponta, só há solenoide de um lado.`], r`$\mu_0ni/2$`),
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
      title: "Faraday e Lenz",
      blocks: [
        {
          type: "formula",
          title: "Lei de Faraday",
          text: r`$$\Phi_B=\int\vec B\cdot d\vec A,\qquad \varepsilon=-N\frac{d\Phi_B}{dt}$$ Unidade de fluxo: weber ($1$ Wb $=1$ T·m²).`,
        },
        {
          type: "text",
          text: r`**Lei de Lenz** (o sinal de menos): a corrente induzida cria um campo que **se opõe à variação** do fluxo. Se o fluxo aumenta, o campo induzido aponta contra; se diminui, a favor.`,
        },
        {
          type: "formula",
          title: "Fem de movimento e gerador",
          text: r`$$\varepsilon=BLv\ \text{(barra deslizando)},\qquad \varepsilon=NBA\omega\sin\omega t\ \text{(bobina girando)}$$`,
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
      ex(r`$B=0{,}5$ T perpendicular a $0{,}1$ m². Fluxo?`, r`$BA$.`, [r`$0{,}05$.`], r`$0{,}05$ Wb`),
      ex(r`Fluxo cai de $0{,}05$ a $0$ Wb em $0{,}1$ s numa espira. Fem?`, r`$\Delta\Phi/\Delta t$.`, [r`$0{,}5$.`], r`$0{,}5$ V`),
      ex(r`Mesma variação numa bobina de $100$ espiras.`, r`Vezes $N$.`, [r`$50$.`], r`$50$ V`),
      ex(r`Ímã parado dentro de uma bobina: há corrente induzida?`, r`Fluxo varia?`, [r`Não varia.`], r`Não`),
      ex(r`Barra de $1$ m a $2$ m/s em $0{,}3$ T. Fem?`, r`$BLv$.`, [r`$0{,}6$.`], r`$0{,}6$ V`),
    ],
    [
      ex(r`Polo norte de um ímã se aproxima de uma espira (vista do lado do ímã). Sentido da corrente?`, r`Lenz: a espira cria um norte voltado para o ímã.`, [r`Norte voltado para quem olha: anti-horário.`], r`Anti-horário (visto do ímã)`),
      ex(r`Gerador: $200$ espiras de $0{,}01$ m² a $60$ Hz em $0{,}5$ T. Fem máxima?`, r`$NBA\omega$.`, [r`$200\cdot0{,}5\cdot0{,}01\cdot377$.`], r`$\approx377$ V`),
      ex(r`$B(t)=0{,}1t^2$ T numa espira de $0{,}2$ m². Fem em $t=3$ s.`, r`$A\frac{dB}{dt}$.`, [r`$0{,}2\cdot0{,}2t$.`], r`$0{,}12$ V`),
      ex(r`Espira de $0{,}04$ m² girada de perpendicular a paralela a $B=0{,}5$ T em $0{,}01$ s. Fem média?`, r`$\Delta\Phi=0{,}02$.`, [r`$\frac{0{,}02}{0{,}01}$.`], r`$2$ V`),
      ex(r`Por que um ímã cai devagar dentro de um tubo de cobre?`, r`Correntes induzidas (de Foucault).`, [r`O ímã induz correntes no tubo que criam campos que se opõem à queda.`], r`Correntes induzidas freiam o ímã (Lenz)`),
    ],
    [
      ex(r`Barra de massa $m$ desliza sem atrito sobre trilhos horizontais (resistência $R$, campo $B$, largura $L$) com velocidade inicial $v_0$. Ache $v(t)$.`, r`$F=-\frac{B^2L^2}{R}v$.`, [r`$m\dot v=-\frac{B^2L^2}Rv$.`], r`$v=v_0e^{-B^2L^2t/(mR)}$`),
      ex(r`Distância total percorrida pela barra até parar.`, r`Integre $v$.`, [r`$\int_0^\infty v_0e^{-t/\tau}dt=v_0\tau$.`], r`$\frac{mRv_0}{B^2L^2}$`),
      ex(r`Barra cai na vertical sobre trilhos num campo horizontal. Velocidade terminal?`, r`$mg=\frac{B^2L^2v}{R}$.`, [r`Força magnética iguala o peso.`], r`$v_t=\frac{mgR}{B^2L^2}$`),
      ex(r`Disco de raio $R$ girando a $\omega$ num campo axial $B$ (disco de Faraday). Fem entre centro e borda?`, r`$d\varepsilon=Bv\,dr=B\omega r\,dr$.`, [r`$\int_0^RB\omega r\,dr$.`], r`$\frac12B\omega R^2$`),
      ex(r`Espira retangular de $a\times b$ se afasta a $v$ de um fio longo com $i$ (lados $a$ paralelos ao fio, lado próximo a $x$). Fem?`, r`$\Phi=\frac{\mu_0ia}{2\pi}\ln\frac{x+b}{x}$.`, [r`$\varepsilon=-\frac{d\Phi}{dt}$ com $\dot x=v$.`], r`$\varepsilon=\frac{\mu_0iav}{2\pi}\frac{b}{x(x+b)}$`),
    ],
    [
      ex(r`Campo elétrico induzido dentro de um solenoide de raio $R$ com $\frac{dB}{dt}$ constante, a $r<R$.`, r`$\oint\vec E\cdot d\vec l=-\frac{d\Phi}{dt}$.`, [r`$E2\pi r=\pi r^2\frac{dB}{dt}$.`], r`$E=\frac r2\frac{dB}{dt}$`),
      ex(r`Por que esse campo induzido não é conservativo?`, r`Circulação.`, [r`Sua circulação numa curva fechada não é zero: não existe potencial elétrico para ele.`], r`Tem circulação não nula`),
      ex(r`Mostre que a potência mecânica para mover a barra é igual à dissipada no resistor.`, r`$Fv$ contra $\frac{\varepsilon^2}{R}$.`, [r`$F=iLB=\frac{B^2L^2v}{R}$; $Fv=\frac{B^2L^2v^2}{R}=\frac{\varepsilon^2}{R}$.`], r`São iguais: a energia se conserva`),
      ex(r`Freio magnético de trens e montanhas-russas: princípio.`, r`Correntes de Foucault.`, [r`Placas condutoras passam por ímãs; as correntes induzidas geram forças contrárias ao movimento, proporcionais à velocidade.`], r`Correntes de Foucault que se opõem ao movimento`),
      ex(r`Uma espira supercondutora ($R=0$) é aproximada de um ímã. O que acontece com o fluxo dentro dela?`, r`$\varepsilon=Li'$ sem resistência.`, [r`Qualquer variação de fluxo seria compensada pela corrente induzida: o fluxo fica constante.`], r`Permanece constante (o fluxo fica "congelado")`),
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
      title: "Indutância",
      blocks: [
        {
          type: "formula",
          title: "Indutância e fem",
          text: r`$$L=\frac{N\Phi}{i},\qquad \varepsilon=-L\frac{di}{dt},\qquad L_{solenoide}=\mu_0n^2A\ell$$ Unidade: henry (H). Indutância mútua: $\varepsilon_2=-M\frac{di_1}{dt}$.`,
        },
        {
          type: "formula",
          title: "Energia magnética",
          text: r`$$U=\frac12Li^2,\qquad u_B=\frac{B^2}{2\mu_0}$$`,
        },
        {
          type: "formula",
          title: "Circuitos RL e LC",
          text: r`$$\text{RL: } i=\frac{\varepsilon}{R}(1-e^{-t/\tau}),\ \tau=\frac LR,\qquad \text{LC: } \omega=\frac{1}{\sqrt{LC}}$$ No LC, a energia oscila entre o capacitor e o indutor.`,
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
      ex(r`Indutor de $2$ H com corrente variando a $3$ A/s. Fem?`, r`$L\frac{di}{dt}$.`, [r`$6$.`], r`$6$ V`),
      ex(r`Energia em $0{,}1$ H com $4$ A.`, r`$\frac12Li^2$.`, [r`$0{,}8$.`], r`$0{,}8$ J`),
      ex(r`Constante de tempo de $L=2$ H e $R=4$ Ω.`, r`$L/R$.`, [r`$0{,}5$.`], r`$0{,}5$ s`),
      ex(r`Frequência angular de $L=1$ mH e $C=1\,\mu$F.`, r`$1/\sqrt{LC}$.`, [r`$\frac1{\sqrt{10^{-9}}}$.`], r`$\approx3{,}16\times10^4$ rad/s`),
      ex(r`Unidade de indutância.`, r`Henry.`, [r`H $=$ V·s/A.`], r`Henry (H)`),
    ],
    [
      ex(r`Solenoide de $1000$ espiras, $20$ cm, área de $4$ cm². Indutância?`, r`$\mu_0N^2A/\ell$.`, [r`$\frac{4\pi\times10^{-7}\cdot10^6\cdot4\times10^{-4}}{0{,}2}$.`], r`$\approx2{,}5$ mH`),
      ex(r`Circuito RL: fração da corrente final após $\tau$.`, r`$1-e^{-1}$.`, [r`$0{,}632$.`], r`$63\%$`),
      ex(r`Densidade de energia num campo de $1$ T.`, r`$\frac{B^2}{2\mu_0}$.`, [r`$\frac{1}{2\cdot4\pi\times10^{-7}}$.`], r`$\approx4\times10^5$ J/m³`),
      ex(r`LC com $C=10\,\mu$F carregado a $10$ V e $L=10$ mH. Corrente máxima?`, r`$\frac12CV^2=\frac12Li^2$.`, [r`$i=V\sqrt{C/L}=10\sqrt{10^{-3}}$.`], r`$\approx0{,}32$ A`),
      ex(r`Transformador com $100$ e $2000$ espiras; primário a $120$ V. Secundário?`, r`$\frac{V_2}{V_1}=\frac{N_2}{N_1}$.`, [r`$120\cdot20$.`], r`$2400$ V`),
    ],
    [
      ex(r`Indutância mútua de dois solenoides coaxiais (interno com $N_2$, área $A$; externo com $n_1$ espiras/m).`, r`Fluxo do externo no interno.`, [r`$M=\frac{N_2\Phi_{21}}{i_1}=\mu_0n_1N_2A$.`], r`$M=\mu_0n_1N_2A$`),
      ex(r`Indutância por metro de um cabo coaxial (raios $a$ e $b$).`, r`Energia ou fluxo entre os condutores.`, [r`$\Phi/\ell=\int_a^b\frac{\mu_0i}{2\pi r}dr$.`], r`$\frac{L}{\ell}=\frac{\mu_0}{2\pi}\ln\frac ba$`),
      ex(r`RL desligado: indutor de $1$ H com $2$ A descarrega em $5$ Ω. Energia dissipada?`, r`Toda a energia do indutor.`, [r`$\frac12\cdot1\cdot4$.`], r`$2$ J`),
      ex(r`Por que abrir de repente um circuito com indutor causa faíscas?`, r`$L\frac{di}{dt}$ enorme.`, [r`A corrente tenta cair a zero quase instantaneamente: a fem induzida fica muito alta e ioniza o ar.`], r`A fem $L\,di/dt$ fica enorme`),
      ex(r`LC: tempo para o capacitor passar de carga máxima a zero.`, r`Um quarto do período.`, [r`$\frac T4=\frac\pi2\sqrt{LC}$.`], r`$\frac\pi2\sqrt{LC}$`),
    ],
    [
      ex(r`Mostre que o LC é análogo ao massa-mola e identifique as correspondências.`, r`$L\ddot q+\frac qC=0$.`, [r`$m\ddot x+kx=0$.`], r`$L\leftrightarrow m$, $1/C\leftrightarrow k$, $q\leftrightarrow x$, $i\leftrightarrow v$`),
      ex(r`Circuito RLC série: condição para oscilar (subamortecido).`, r`Análogo ao oscilador amortecido.`, [r`$L\ddot q+R\dot q+\frac qC=0$: $R<2\sqrt{L/C}$.`], r`$R<2\sqrt{L/C}$`),
      ex(r`Energia de um solenoide como $\frac{B^2}{2\mu_0}\cdot$volume: verifique.`, r`$L=\mu_0n^2A\ell$, $B=\mu_0ni$.`, [r`$\frac12\mu_0n^2A\ell i^2=\frac{(\mu_0ni)^2}{2\mu_0}A\ell$.`], r`Iguais`),
      ex(r`Transformador ideal com carga $R$ no secundário: que resistência o primário "vê"?`, r`$V_2=\frac{N_2}{N_1}V_1$, $i_2=\frac{N_1}{N_2}i_1$.`, [r`$R_{ef}=\frac{V_1}{i_1}=\left(\frac{N_1}{N_2}\right)^2R$.`], r`$(N_1/N_2)^2R$`),
      ex(r`Duas bobinas com $L_1$ e $L_2$ acopladas perfeitamente. Mostre que $M=\sqrt{L_1L_2}$.`, r`Mesmo fluxo por espira.`, [r`$L_1\propto N_1^2$, $L_2\propto N_2^2$, $M\propto N_1N_2$.`], r`$M=\sqrt{L_1L_2}$ (coeficiente de acoplamento $1$)`),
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
      id: "ca",
      title: "RLC série",
      blocks: [
        {
          type: "formula",
          title: "Reatâncias e impedância",
          text: r`$$X_L=\omega L,\qquad X_C=\frac{1}{\omega C},\qquad Z=\sqrt{R^2+(X_L-X_C)^2},\qquad \tan\phi=\frac{X_L-X_C}{R}$$ $I_{max}=\frac{V_{max}}{Z}$. No indutor a tensão adianta $90°$ da corrente; no capacitor, atrasa $90°$.`,
        },
        {
          type: "formula",
          title: "Valores eficazes e potência",
          text: r`$$V_{ef}=\frac{V_{max}}{\sqrt2},\qquad P_m=V_{ef}I_{ef}\cos\phi=I_{ef}^2R$$ $\cos\phi$ é o fator de potência.`,
        },
        {
          type: "text",
          text: r`**Ressonância:** $X_L=X_C$, isto é, $\omega_0=\frac1{\sqrt{LC}}$. A impedância é mínima ($Z=R$), a corrente é máxima e fica em fase com a tensão.`,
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
      ex(r`Tensão de pico da rede de $127$ V eficazes.`, r`$\sqrt2V_{ef}$.`, [r`$127\cdot1{,}414$.`], r`$\approx180$ V`),
      ex(r`Reatância de $0{,}1$ H a $60$ Hz.`, r`$2\pi fL$.`, [r`$377\cdot0{,}1$.`], r`$\approx37{,}7$ Ω`),
      ex(r`Reatância de $100\,\mu$F a $60$ Hz.`, r`$\frac{1}{2\pi fC}$.`, [r`$\frac{1}{377\cdot10^{-4}}$.`], r`$\approx26{,}5$ Ω`),
      ex(r`Frequência dobra: o que acontece com $X_L$ e $X_C$?`, r`$\omega$ e $1/\omega$.`, [r`$X_L$ dobra; $X_C$ cai à metade.`], r`$X_L$ dobra e $X_C$ cai pela metade`),
      ex(r`Na ressonância, a impedância vale...`, r`$X_L=X_C$.`, [r`$Z=R$.`], r`$R$`),
    ],
    [
      ex(r`Frequência de ressonância de $L=10$ mH e $C=1\,\mu$F.`, r`$\frac{1}{2\pi\sqrt{LC}}$.`, [r`$\frac{1}{2\pi\cdot10^{-4}}$.`], r`$\approx1{,}59$ kHz`),
      ex(r`$R=30$ Ω e $X_L=40$ Ω em série com $50$ V eficazes. Corrente e fator de potência?`, r`$Z=50$.`, [r`$I=1$ A; $\cos\phi=0{,}6$.`], r`$1$ A e $0{,}6$`),
      ex(r`Potência média no caso anterior.`, r`$I^2R$.`, [r`$30$.`], r`$30$ W`),
      ex(r`Capacitor puro em CA: potência média?`, r`$\cos90°$.`, [r`Zero.`], r`Zero`),
      ex(r`RLC na ressonância com $R=10$ Ω e $V_{ef}=120$ V. Corrente?`, r`$V/R$.`, [r`$12$.`], r`$12$ A`),
    ],
    [
      ex(r`Mesmo RLC ($L=0{,}1$ H) na ressonância: tensão eficaz no indutor, se $\omega_0=1000$ rad/s.`, r`$IX_L$.`, [r`$12\cdot100$.`], r`$1200$ V (maior que a da fonte!)`),
      ex(r`Fator $Q$ do circuito anterior.`, r`$Q=\frac{\omega_0L}{R}$.`, [r`$\frac{100}{10}$.`], r`$10$`),
      ex(r`Motor de $1000$ W com fator de potência $0{,}7$ em $220$ V. Corrente?`, r`$P=VI\cos\phi$.`, [r`$\frac{1000}{154}$.`], r`$\approx6{,}5$ A`),
      ex(r`Que capacitância em paralelo leva esse fator para $1$ ($60$ Hz)?`, r`Potência reativa $Q=P\tan\phi$.`, [r`$\tan\phi=1{,}02$; $Q=1020$ var; $C=\frac{Q}{\omega V^2}=\frac{1020}{377\cdot48\,400}$.`], r`$\approx56\,\mu$F`),
      ex(r`Filtro RC: em que frequência a tensão no capacitor é $\frac1{\sqrt2}$ da entrada ($R=1$ kΩ, $C=1\,\mu$F)?`, r`$X_C=R$.`, [r`$\omega=\frac{1}{RC}=1000$ rad/s.`], r`$\approx159$ Hz (frequência de corte)`),
    ],
    [
      ex(r`Mostre que a potência média num RLC é $\frac{V_{ef}^2R}{Z^2}$.`, r`$P=I_{ef}^2R$.`, [r`$I_{ef}=\frac{V_{ef}}{Z}$.`], r`$P=V_{ef}^2R/Z^2$`),
      ex(r`Use fasores: $R=3$ Ω e $X_L=4$ Ω em paralelo com $10$ V. Corrente total?`, r`Correntes defasadas $90°$.`, [r`$I_R=\frac{10}3$, $I_L=\frac{10}4$; $\sqrt{11{,}1+6{,}25}$.`], r`$\approx4{,}17$ A`),
      ex(r`Por que a rede elétrica usa CA e não CC?`, r`Transformadores.`, [r`CA permite elevar a tensão com transformadores para transmitir com pouca perda e baixar perto do consumo.`], r`Por causa dos transformadores (transmissão eficiente)`),
      ex(r`Largura de banda de um RLC série: $\Delta\omega=\frac RL$. Para $R=10$ Ω e $L=0{,}1$ H?`, r`Substitua.`, [r`$100$ rad/s.`], r`$100$ rad/s ($\approx16$ Hz)`),
      ex(r`Valor eficaz de uma onda quadrada de amplitude $V_0$ e de uma onda triangular.`, r`Média de $v^2$.`, [r`Quadrada: $V_0^2$ sempre. Triangular: $\frac{V_0^2}{3}$.`], r`$V_0$ e $V_0/\sqrt3$`),
    ],
  ],
  moreTopics: [],
};
