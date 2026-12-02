import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f1LeisNewton: Lesson = {
  slug: "leis-de-newton",
  title: "Leis de Newton",
  summary: "Inércia, segunda lei, ação e reação, diagramas de corpo livre e referenciais inerciais.",
  goals: [
    "Enunciar e aplicar as três leis de Newton",
    "Desenhar diagramas de corpo livre",
    "Resolver sistemas de blocos ligados",
  ],
  sections: [
    {
      id: "leis",
      title: "As três leis",
      blocks: [
        {
          type: "list",
          items: [
            r`**1ª (inércia):** sem força resultante, o corpo mantém velocidade constante (inclusive zero). Vale em referenciais **inerciais**.`,
            r`**2ª:** $\vec F_{res}=m\vec a$. A força resultante é a soma vetorial de todas as forças sobre o corpo.`,
            r`**3ª (ação e reação):** se A faz $\vec F$ em B, B faz $-\vec F$ em A. As duas forças atuam em **corpos diferentes**, por isso nunca se cancelam entre si.`,
          ],
        },
        {
          type: "text",
          text: r`**Roteiro:** isole cada corpo, desenhe todas as forças que agem nele (diagrama de corpo livre), escolha eixos (um deles na direção da aceleração) e escreva $\sum F_x=ma_x$ e $\sum F_y=ma_y$.`,
        },
        {
          type: "example",
          statement: r`Blocos de $2$ kg e $3$ kg encostados num piso sem atrito; uma força de $10$ N empurra o de $2$ kg. Aceleração e força de contato?`,
          steps: [r`Sistema: $a=\frac{10}{5}=2$ m/s².`, r`Bloco de $3$ kg: $F_c=3\cdot2$.`],
          answer: r`$a=2$ m/s² e $F_c=6$ N`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Força de $20$ N num corpo de $4$ kg. Aceleração?`, r`$F/m$.`, [r`$20/4$.`], r`$5$ m/s²`),
      ex(r`Que força acelera $1000$ kg a $2$ m/s²?`, r`$ma$.`, [r`$1000\cdot2$.`], r`$2000$ N`),
      ex(r`Duas forças de $3$ N e $4$ N perpendiculares num corpo de $1$ kg. Aceleração?`, r`Resultante $5$ N.`, [r`$5/1$.`], r`$5$ m/s²`),
      ex(r`Um livro em repouso numa mesa: qual a reação do peso dele?`, r`Peso é a Terra puxando o livro.`, [r`Reação: o livro puxa a Terra para cima.`], r`A força do livro sobre a Terra`),
      ex(r`Carro a $80$ km/h constantes numa reta. Força resultante?`, r`1ª lei.`, [r`Velocidade constante: $a=0$.`], r`Zero`),
    ],
    [
      ex(r`Blocos de $3$ e $2$ kg ligados por fio, puxados por $15$ N no de $3$ kg (sem atrito). Tração no fio?`, r`$a=3$ m/s²; puxe o de $2$ kg.`, [r`$T=2\cdot3$.`], r`$6$ N`),
      ex(r`Corpo de $2$ kg com $\vec F_1=4\hat i$ N e $\vec F_2=-2\hat i+6\hat j$ N. Aceleração?`, r`Soma e divida.`, [r`$\vec F=2\hat i+6\hat j$.`], r`$\hat i+3\hat j$ m/s²`),
      ex(r`Carro de $1200$ kg freia de $20$ m/s a $0$ em $40$ m. Força média de frenagem?`, r`$a=v^2/2d$.`, [r`$a=5$ m/s²; $1200\cdot5$.`], r`$6000$ N`),
      ex(r`Elevador de $500$ kg sobe acelerando a $2$ m/s² ($g=10$). Tração no cabo?`, r`$T-mg=ma$.`, [r`$500\cdot12$.`], r`$6000$ N`),
      ex(r`Por que, ao empurrar uma parede, você não é empurrado para trás com força maior que a sua?`, r`3ª lei.`, [r`A parede faz em você exatamente a força que você faz nela.`], r`As forças de ação e reação têm o mesmo módulo`),
    ],
    [
      ex(r`Máquina de Atwood: $3$ kg e $5$ kg ($g=10$). Aceleração e tração?`, r`$a=\frac{(m_2-m_1)g}{m_1+m_2}$.`, [r`$a=\frac{20}{8}=2{,}5$; $T=3(10+2{,}5)$.`], r`$a=2{,}5$ m/s² e $T=37{,}5$ N`),
      ex(r`Bloco de $4$ kg numa mesa sem atrito ligado por fio (polia) a um bloco de $1$ kg pendurado ($g=10$). Aceleração?`, r`Só o peso de $1$ kg move o sistema.`, [r`$\frac{10}{5}$.`], r`$2$ m/s²`),
      ex(r`Três blocos de $1$, $2$ e $3$ kg em fila, puxados por $12$ N no de $3$ kg. Tração entre $1$ e $2$ kg?`, r`$a=2$.`, [r`O fio puxa só o de $1$ kg: $T=1\cdot2$.`], r`$2$ N`),
      ex(r`Pessoa de $70$ kg numa balança dentro de elevador descendo e freando a $2$ m/s² ($g=10$). Leitura?`, r`Aceleração para cima.`, [r`$N=m(g+a)=70\cdot12$.`], r`$840$ N`),
      ex(r`Corpo de $5$ kg com $\vec v(t)=(2t)\hat i+(3t^2)\hat j$. Força em $t=1$ s?`, r`$\vec F=m\,d\vec v/dt$.`, [r`$\vec a=2\hat i+6t\hat j$.`], r`$10\hat i+30\hat j$ N`),
    ],
    [
      ex(r`Corda de massa $m$ e comprimento $L$ puxada por $F$ numa ponta, sem atrito. Tração a uma distância $x$ da ponta puxada?`, r`O resto da corda $(L-x)$ acelera com $F/m$.`, [r`$T=\frac{m(L-x)}{L}\cdot\frac Fm$.`], r`$T=F(1-x/L)$`),
      ex(r`Corpo cai num fluido com $F=-bv$. Velocidade terminal?`, r`$mg=bv_t$.`, [r`Aceleração zero quando o atrito iguala o peso.`], r`$v_t=mg/b$`),
      ex(r`Por que é mais fácil parar um carrinho de supermercado vazio do que cheio, na mesma velocidade?`, r`Inércia.`, [r`Mais massa exige mais força para a mesma desaceleração.`], r`A massa (inércia) maior exige mais força`),
      ex(r`Atwood com polia móvel: massa $m_1$ pendurada no eixo da polia móvel e $m_2$ na ponta do fio. Relação entre as acelerações?`, r`Vínculo do fio.`, [r`Se $m_2$ desce $x$, a polia móvel sobe $x/2$.`], r`$a_1=a_2/2$`),
      ex(r`Um ímã e um prego se atraem. O prego é mais leve. Quem acelera mais, se estiverem livres?`, r`Forças iguais e opostas.`, [r`$a=F/m$: massa menor, aceleração maior.`], r`O prego`),
    ],
  ],
  moreTopics: [],
};

export const f1PesoNormalTracao: Lesson = {
  slug: "forcas-peso-normal-e-tracao",
  title: "Forças Peso, Normal e Tração",
  summary: "Peso, força normal em planos e elevadores, tração em fios e polias, plano inclinado.",
  goals: [
    "Calcular peso e força normal em situações variadas",
    "Resolver o plano inclinado sem atrito",
    "Usar tração em fios ideais e polias",
  ],
  sections: [
    {
      id: "forcas",
      title: "Peso, normal e tração",
      blocks: [
        {
          type: "list",
          items: [
            r`**Peso:** $P=mg$, vertical para baixo. É a força da Terra; massa não muda, peso depende de $g$.`,
            r`**Normal:** perpendicular à superfície, empurrando o corpo para fora dela. **Não** é sempre igual ao peso: depende das outras forças e da aceleração.`,
            r`**Tração:** ao longo do fio, puxando. Fio ideal (leve e inextensível) passando por polia ideal: mesma tração dos dois lados.`,
          ],
        },
        {
          type: "formula",
          title: "Plano inclinado de ângulo θ",
          text: r`$$P_\parallel=mg\sin\theta,\qquad P_\perp=mg\cos\theta,\qquad N=mg\cos\theta,\qquad a=g\sin\theta\ \text{(sem atrito)}$$`,
        },
        {
          type: "example",
          statement: r`Bloco de $2$ kg num plano de $30°$ sem atrito ($g=10$). Normal e aceleração?`,
          steps: [r`$N=20\cos30°=17{,}3$ N.`, r`$a=10\sin30°=5$ m/s².`],
          answer: r`$N\approx17{,}3$ N e $a=5$ m/s²`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Peso de $60$ kg com $g=9{,}8$.`, r`$mg$.`, [r`$60\cdot9{,}8$.`], r`$588$ N`),
      ex(r`Mesma pessoa na Lua ($g=1{,}6$). Massa e peso?`, r`Massa não muda.`, [r`$60\cdot1{,}6$.`], r`$60$ kg e $96$ N`),
      ex(r`Livro de $1$ kg em repouso numa mesa ($g=10$). Normal?`, r`Equilíbrio vertical.`, [r`$N=mg$.`], r`$10$ N`),
      ex(r`Lustre de $5$ kg pendurado por um fio ($g=10$). Tração?`, r`Equilíbrio.`, [r`$T=mg$.`], r`$50$ N`),
      ex(r`Aceleração num plano de $45°$ sem atrito ($g=10$).`, r`$g\sin\theta$.`, [r`$10\cdot0{,}707$.`], r`$\approx7{,}07$ m/s²`),
    ],
    [
      ex(r`Caixa de $10$ kg com alguém empurrando-a para baixo com $30$ N ($g=10$). Normal?`, r`Some as forças verticais.`, [r`$100+30$.`], r`$130$ N`),
      ex(r`Caixa de $10$ kg puxada por $50$ N a $37°$ acima da horizontal ($\sin=0{,}6$, $g=10$). Normal?`, r`Parte da força alivia.`, [r`$100-50\cdot0{,}6$.`], r`$70$ N`),
      ex(r`Quadro de $4$ kg pendurado por dois fios a $30°$ com a horizontal cada ($g=10$). Tração em cada fio?`, r`$2T\sin30°=mg$.`, [r`$T=40$.`], r`$40$ N`),
      ex(r`Bloco desce um plano de $5$ m de comprimento e $3$ m de altura, sem atrito, do repouso ($g=10$). Velocidade no fim?`, r`$a=g\sin\theta=6$.`, [r`$v^2=2\cdot6\cdot5$.`], r`$\approx7{,}75$ m/s`),
      ex(r`Pessoa de $60$ kg num elevador subindo e freando a $3$ m/s² ($g=10$). Normal?`, r`Aceleração para baixo.`, [r`$60(10-3)$.`], r`$420$ N`),
    ],
    [
      ex(r`Bloco de $3$ kg num plano de $30°$ sem atrito ligado por polia no topo a um bloco de $2$ kg pendurado ($g=10$). Aceleração?`, r`$m_2g-m_1g\sin\theta$.`, [r`$\frac{20-15}{5}$.`], r`$1$ m/s² (o pendurado desce)`),
      ex(r`Mesmo sistema: tração.`, r`Bloco pendurado: $m_2g-T=m_2a$.`, [r`$20-2=18$.`], r`$18$ N`),
      ex(r`Semáforo de $20$ kg pendurado por dois cabos: um a $30°$ e outro a $60°$ com a horizontal ($g=10$). Trações?`, r`Equilíbrio em $x$ e $y$.`, [r`$T_1\cos30=T_2\cos60$; $T_1\sin30+T_2\sin60=200$.`, r`$T_2=\sqrt3T_1$; $0{,}5T_1+1{,}5T_1=200$.`], r`$T_1=100$ N e $T_2\approx173$ N`),
      ex(r`Com que aceleração horizontal deve andar um plano de $\theta$ para um bloco não escorregar (sem atrito)?`, r`Normal faz a força horizontal.`, [r`$N\cos\theta=mg$; $N\sin\theta=ma$.`], r`$a=g\tan\theta$`),
      ex(r`Corpo de $2$ kg pendurado no teto de um vagão que acelera a $5$ m/s²: ângulo do fio com a vertical ($g=10$)?`, r`$\tan\phi=a/g$.`, [r`$\arctan0{,}5$.`], r`$\approx26{,}6°$`),
    ],
    [
      ex(r`Polia ideal com talha de $4$ segmentos de corda sustentando uma carga de $800$ N. Força para segurar?`, r`Cada segmento tem a mesma tração.`, [r`$4T=800$.`], r`$200$ N`),
      ex(r`Pêndulo cônico: massa num fio de comprimento $L$ fazendo ângulo $\theta$ com a vertical. Período?`, r`$T\cos\theta=mg$; $T\sin\theta=m\omega^2L\sin\theta$.`, [r`$\omega^2=\frac{g}{L\cos\theta}$.`], r`$2\pi\sqrt{L\cos\theta/g}$`),
      ex(r`Corrente pendurada em $L$ com massa $m$. Tração a uma altura $y$ acima da ponta de baixo?`, r`Sustenta a parte de baixo.`, [r`Massa abaixo: $my/L$.`], r`$T=mgy/L$`),
      ex(r`Prove que, num plano sem atrito, o tempo para descer uma corda de um círculo vertical a partir do ponto mais alto não depende da corda.`, r`Corda de ângulo $\theta$ com a vertical: comprimento $2R\cos\theta$, $a=g\cos\theta$.`, [r`$2R\cos\theta=\frac12g\cos\theta\,t^2$.`], r`$t=\sqrt{4R/g}$ para qualquer corda`),
      ex(r`Uma pessoa de $70$ kg puxa a corda que a sustenta numa cadeira de $10$ kg presa a uma polia no teto (corda passa pela polia e volta à mão dela). Força para subir com velocidade constante ($g=10$)?`, r`Duas partes da corda sustentam o sistema.`, [r`$2T=800$.`], r`$400$ N`),
    ],
  ],
  moreTopics: [],
};

export const f1Atrito: Lesson = {
  slug: "atrito",
  title: "Atrito",
  summary: "Atrito estático e cinético, coeficientes, plano inclinado com atrito e sistemas de blocos.",
  goals: [
    "Distinguir atrito estático e cinético",
    "Saber quando o bloco começa a deslizar",
    "Resolver planos inclinados e sistemas com atrito",
  ],
  sections: [
    {
      id: "atrito",
      title: "Estático e cinético",
      blocks: [
        {
          type: "formula",
          title: "Leis do atrito",
          text: r`$$f_e\le\mu_eN,\qquad f_c=\mu_cN,\qquad \mu_c<\mu_e$$`,
        },
        {
          type: "list",
          items: [
            r`O **estático** se ajusta à força aplicada até o máximo $\mu_eN$; só vale $\mu_eN$ na iminência de deslizar.`,
            r`O **cinético** age quando há deslizamento, oposto à velocidade relativa, e vale $\mu_cN$.`,
            r`O atrito não depende da área de contato (modelo simples).`,
          ],
        },
        {
          type: "formula",
          title: "Plano inclinado com atrito",
          text: r`Desce com $a=g(\sin\theta-\mu_c\cos\theta)$. Fica parado se $\tan\theta\le\mu_e$; o ângulo limite é $\tan\theta_c=\mu_e$.`,
        },
        {
          type: "example",
          statement: r`Caixa de $10$ kg, $\mu_e=0{,}5$, $\mu_c=0{,}3$ ($g=10$). Empurrada com $40$ N, ela se move? E com $60$ N, qual a aceleração?`,
          steps: [r`$f_{e,max}=50$ N $>40$: não se move (o atrito vale $40$ N).`, r`Com $60$ N: desliza; $a=\frac{60-30}{10}$.`],
          answer: r`Com $40$ N fica parada; com $60$ N, $a=3$ m/s²`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$N=100$ N e $\mu_c=0{,}2$. Atrito cinético?`, r`$\mu_cN$.`, [r`$0{,}2\cdot100$.`], r`$20$ N`),
      ex(r`Bloco parado com $\mu_e=0{,}4$ e $N=50$ N, empurrado com $10$ N. Atrito?`, r`Estático se ajusta.`, [r`$10<20$: atrito $=10$ N.`], r`$10$ N`),
      ex(r`Qual costuma ser maior: $\mu_e$ ou $\mu_c$?`, r`É mais difícil começar a mover.`, [r`$\mu_e>\mu_c$.`], r`$\mu_e$`),
      ex(r`Bloco desliza num piso com $\mu_c=0{,}25$ ($g=10$). Desaceleração?`, r`$\mu_cg$.`, [r`$0{,}25\cdot10$.`], r`$2{,}5$ m/s²`),
      ex(r`Ângulo em que um bloco com $\mu_e=1$ começa a escorregar.`, r`$\tan\theta=\mu_e$.`, [r`$\arctan1$.`], r`$45°$`),
    ],
    [
      ex(r`Disco de hóquei a $10$ m/s com $\mu_c=0{,}1$ ($g=10$). Distância até parar?`, r`$a=1$; $v^2/2a$.`, [r`$100/2$.`], r`$50$ m`),
      ex(r`Bloco de $5$ kg puxado por $30$ N com $\mu_c=0{,}2$ ($g=10$). Aceleração?`, r`$F-\mu mg=ma$.`, [r`$\frac{30-10}{5}$.`], r`$4$ m/s²`),
      ex(r`Bloco desce um plano de $37°$ com $\mu_c=0{,}5$ ($\sin=0{,}6$, $\cos=0{,}8$, $g=10$). Aceleração?`, r`$g(\sin-\mu\cos)$.`, [r`$10(0{,}6-0{,}4)$.`], r`$2$ m/s²`),
      ex(r`Carro a $20$ m/s freia com rodas travadas, $\mu_c=0{,}8$ ($g=10$). Distância?`, r`$a=8$.`, [r`$400/16$.`], r`$25$ m`),
      ex(r`Bloco sobe um plano de $30°$ lançado a $10$ m/s, $\mu_c=0{,}2$ ($g=10$). Desaceleração?`, r`Peso e atrito contra o movimento.`, [r`$10(0{,}5+0{,}2\cdot0{,}866)$.`], r`$\approx6{,}73$ m/s²`),
    ],
    [
      ex(r`Bloco de $2$ kg numa mesa ($\mu_c=0{,}25$) ligado a um de $3$ kg pendurado ($g=10$). Aceleração?`, r`$\frac{m_2g-\mu m_1g}{m_1+m_2}$.`, [r`$\frac{30-5}{5}$.`], r`$5$ m/s²`),
      ex(r`Força mínima a $37°$ acima da horizontal para mover uma caixa de $10$ kg com $\mu_e=0{,}5$ ($g=10$)?`, r`$F\cos\theta=\mu(mg-F\sin\theta)$.`, [r`$0{,}8F=0{,}5(100-0{,}6F)$; $1{,}1F=50$.`], r`$\approx45{,}5$ N`),
      ex(r`Bloco A ($2$ kg) sobre B ($4$ kg); $\mu_e=0{,}3$ entre eles, chão liso; força em B ($g=10$). Maior força para A não escorregar?`, r`A só acelera pelo atrito: $a_{max}=\mu g=3$.`, [r`$F=6\cdot3$.`], r`$18$ N`),
      ex(r`Caixa no chão de um caminhão ($\mu_e=0{,}4$). Maior aceleração do caminhão sem a caixa deslizar ($g=10$)?`, r`$\mu_eg$.`, [r`$0{,}4\cdot10$.`], r`$4$ m/s²`),
      ex(r`Bloco desce com velocidade constante num plano de $20°$. Quanto vale $\mu_c$?`, r`$a=0$.`, [r`$\mu_c=\tan20°$.`], r`$\approx0{,}36$`),
    ],
    [
      ex(r`Qual o ângulo da força que minimiza o esforço para arrastar uma caixa com coeficiente $\mu$?`, r`Derive $F(\theta)=\frac{\mu mg}{\cos\theta+\mu\sin\theta}$.`, [r`Máximo de $\cos\theta+\mu\sin\theta$: $\tan\theta=\mu$.`], r`$\tan\theta=\mu$`),
      ex(r`Bloco sobe e desce um plano com atrito. Por que o tempo de descida é maior que o de subida?`, r`Acelerações diferentes.`, [r`Na subida, peso e atrito se somam: $a$ maior. Na descida, se opõem: $a$ menor. Mesma distância, $t=\sqrt{2d/a}$.`], r`Na descida a aceleração é menor`),
      ex(r`Corda enrolada num poste: com $\mu=0{,}3$ e $1{,}5$ volta, quanto uma força de $50$ N segura? (equação do cabrestante)`, r`$T_2=T_1e^{\mu\beta}$.`, [r`$\beta=3\pi$; $e^{0{,}9\pi}=e^{2{,}83}=16{,}9$.`], r`$\approx845$ N`),
      ex(r`Por que carros com freios ABS param em distância menor que com rodas travadas?`, r`Estático contra cinético.`, [r`Sem travar, o pneu rola sem deslizar e usa o atrito estático, maior que o cinético.`], r`Usa o atrito estático, maior que o cinético`),
      ex(r`Bloco de $m$ empurrado contra uma parede vertical por uma força horizontal $F$. Menor $F$ para não cair?`, r`O atrito sustenta o peso.`, [r`$\mu_eF=mg$.`], r`$F=mg/\mu_e$`),
    ],
  ],
  moreTopics: [],
};

export const f1ElasticaCentripeta: Lesson = {
  slug: "forcas-elastica-centripeta-e-de-arraste",
  title: "Forças Elástica, Centrípeta e de Arraste",
  summary: "Lei de Hooke e associação de molas, dinâmica do movimento circular (curvas, loop, órbitas) e resistência do ar.",
  goals: [
    "Aplicar a lei de Hooke e associar molas",
    "Identificar quem faz o papel de força centrípeta",
    "Resolver curvas planas e inclinadas e o loop",
    "Calcular a velocidade terminal com arraste",
  ],
  sections: [
    {
      id: "elastica",
      title: "Força elástica",
      blocks: [
        {
          type: "formula",
          title: "Lei de Hooke e associações",
          text: r`$$F=-kx,\qquad \text{série: }\frac1{k_{eq}}=\frac1{k_1}+\frac1{k_2},\qquad \text{paralelo: }k_{eq}=k_1+k_2$$`,
        },
      ],
    },
    {
      id: "centripeta",
      title: "Força centrípeta",
      blocks: [
        {
          type: "formula",
          title: "Dinâmica circular",
          text: r`$$F_{c}=\frac{mv^2}{R}=m\omega^2R$$ Não é uma força nova: é a **resultante** das forças na direção do centro (tração, normal, atrito, gravidade...).`,
        },
        {
          type: "list",
          items: [
            r`**Curva plana:** o atrito estático faz a centrípeta: $v_{max}=\sqrt{\mu_egR}$.`,
            r`**Curva inclinada sem atrito:** $\tan\theta=\frac{v^2}{gR}$.`,
            r`**Topo do loop:** velocidade mínima quando a normal vai a zero: $v_{min}=\sqrt{gR}$.`,
          ],
        },
      ],
    },
    {
      id: "arraste",
      title: "Arraste",
      blocks: [
        {
          type: "formula",
          title: "Resistência do ar",
          text: r`$$D=\tfrac12C\rho Av^2,\qquad v_t=\sqrt{\frac{2mg}{C\rho A}}$$ Na velocidade terminal, o arraste iguala o peso e a aceleração some. Em velocidades baixas, o arraste é linear: $F=bv$.`,
        },
        {
          type: "example",
          statement: r`Carro numa curva plana de $50$ m de raio com $\mu_e=0{,}8$ ($g=10$). Velocidade máxima?`,
          steps: [r`$\mu mg=\frac{mv^2}{R}$.`, r`$v=\sqrt{0{,}8\cdot10\cdot50}=20$.`],
          answer: r`$20$ m/s ($72$ km/h)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Mola de $k=200$ N/m esticada $0{,}1$ m. Força?`, r`$kx$.`, [r`$200\cdot0{,}1$.`], r`$20$ N`),
      ex(r`Duas molas de $100$ N/m em paralelo. $k_{eq}$?`, r`Some.`, [r`$100+100$.`], r`$200$ N/m`),
      ex(r`Mesmas molas em série.`, r`Inversos.`, [r`$\frac{100}{2}$.`], r`$50$ N/m`),
      ex(r`Pedra de $0{,}5$ kg girando a $4$ m/s em raio $1$ m. Força centrípeta?`, r`$mv^2/R$.`, [r`$0{,}5\cdot16$.`], r`$8$ N`),
      ex(r`Numa curva plana, que força faz o papel de centrípeta no carro?`, r`O carro não desliza para fora.`, [r`O atrito estático dos pneus.`], r`O atrito estático`),
    ],
    [
      ex(r`Massa de $2$ kg pendurada estica uma mola $5$ cm ($g=10$). Constante?`, r`$kx=mg$.`, [r`$\frac{20}{0{,}05}$.`], r`$400$ N/m`),
      ex(r`Velocidade mínima no topo de um loop de raio $2{,}5$ m ($g=10$).`, r`$\sqrt{gR}$.`, [r`$\sqrt{25}$.`], r`$5$ m/s`),
      ex(r`Curva inclinada sem atrito, raio $100$ m, para $20$ m/s ($g=10$). Ângulo?`, r`$\tan\theta=v^2/gR$.`, [r`$\arctan0{,}4$.`], r`$\approx21{,}8°$`),
      ex(r`Carro de $1000$ kg passa a $10$ m/s no topo de uma lombada de raio $20$ m ($g=10$). Normal?`, r`$mg-N=mv^2/R$.`, [r`$10\,000-5000$.`], r`$5000$ N`),
      ex(r`Velocidade máxima no topo da lombada antes de perder contato.`, r`$N=0$.`, [r`$\sqrt{gR}=\sqrt{200}$.`], r`$\approx14{,}1$ m/s`),
    ],
    [
      ex(r`Balde com água girando num círculo vertical de raio $1$ m. Menor velocidade no alto sem derramar ($g=10$)?`, r`$\sqrt{gR}$.`, [r`$\sqrt{10}$.`], r`$\approx3{,}16$ m/s`),
      ex(r`Pedra de $0{,}2$ kg num fio de $0{,}5$ m girando num círculo vertical a $5$ m/s no ponto mais baixo ($g=10$). Tração ali?`, r`$T-mg=mv^2/R$.`, [r`$2+0{,}2\cdot50$.`], r`$12$ N`),
      ex(r`Paraquedista de $80$ kg com $C\rho A/2=0{,}25$ kg/m ($g=10$). Velocidade terminal?`, r`$mg=0{,}25v^2$.`, [r`$v^2=3200$.`], r`$\approx56{,}6$ m/s`),
      ex(r`Rotor de parque (cilindro de raio $2$ m gira e o piso cai). Com $\mu_e=0{,}5$, qual a menor rotação ($g=10$)?`, r`Atrito segura o peso: $\mu m\omega^2R=mg$.`, [r`$\omega^2=\frac{10}{0{,}5\cdot2}=10$.`], r`$\omega\approx3{,}16$ rad/s ($\approx30$ rpm)`),
      ex(r`Velocidade de um satélite em órbita circular baixa ($R=6{,}4\times10^6$ m, $g=9{,}8$).`, r`$g=v^2/R$.`, [r`$\sqrt{9{,}8\cdot6{,}4\times10^6}$.`], r`$\approx7{,}9$ km/s`),
    ],
    [
      ex(r`Curva inclinada de $\theta$ com atrito $\mu$: velocidade máxima.`, r`Atrito para baixo do plano.`, [r`$N\cos\theta-f\sin\theta=mg$; $N\sin\theta+f\cos\theta=\frac{mv^2}R$, com $f=\mu N$.`], r`$v_{max}=\sqrt{gR\frac{\sin\theta+\mu\cos\theta}{\cos\theta-\mu\sin\theta}}$`),
      ex(r`Corpo cai com arraste linear $bv$. Ache $v(t)$ partindo do repouso.`, r`$m\dot v=mg-bv$.`, [r`$v=v_t(1-e^{-bt/m})$ com $v_t=mg/b$.`], r`$v=\frac{mg}{b}(1-e^{-bt/m})$`),
      ex(r`Massa numa mesa girando (sem atrito) presa por fio que passa por um furo no centro e segura uma massa $M$ pendurada. Velocidade da massa $m$ em órbita de raio $r$?`, r`A tração (igual a $Mg$) é a centrípeta.`, [r`$Mg=\frac{mv^2}r$.`], r`$v=\sqrt{Mgr/m}$`),
      ex(r`Mola de $k$ e comprimento natural $L_0$ com massa $m$ girando a $\omega$ numa mesa lisa. Raio da órbita?`, r`$k(R-L_0)=m\omega^2R$.`, [r`$R(k-m\omega^2)=kL_0$.`], r`$R=\frac{kL_0}{k-m\omega^2}$ (exige $\omega^2<k/m$)`),
      ex(r`Por que, numa curva, sentimos ser jogados para fora?`, r`Referencial não inercial.`, [r`No referencial do carro aparece a "força centrífuga". Na verdade, o corpo tende a seguir reto (inércia) e o carro curva sob ele.`], r`É a inércia; a "centrífuga" só existe no referencial do carro`),
    ],
  ],
  moreTopics: [],
};

export const f1EnergiaCineticaPotencial: Lesson = {
  slug: "energia-cinetica-e-potencial",
  title: "Energia Cinética e Potencial",
  summary: "Energia cinética, energia potencial gravitacional e elástica, unidades e ordens de grandeza.",
  goals: [
    "Calcular energia cinética e potencial",
    "Escolher o nível de referência para a potencial gravitacional",
    "Relacionar variação de energia com mudanças de velocidade e altura",
  ],
  sections: [
    {
      id: "energias",
      title: "Formas de energia mecânica",
      blocks: [
        {
          type: "formula",
          title: "Energias",
          text: r`$$K=\tfrac12mv^2,\qquad U_g=mgh,\qquad U_e=\tfrac12kx^2$$ Unidade: joule ($1$ J $=1$ N·m). Só **variações** de energia potencial têm significado físico; o nível $h=0$ é escolha sua.`,
        },
        {
          type: "text",
          text: r`A energia cinética cresce com o **quadrado** da velocidade: dobrar a velocidade quadruplica $K$. Por isso a distância de frenagem também quadruplica.`,
        },
        {
          type: "example",
          statement: r`Carro de $1000$ kg a $72$ km/h. Energia cinética? De que altura teria de cair para ter essa energia ($g=10$)?`,
          steps: [r`$v=20$ m/s; $K=\frac12\cdot1000\cdot400=200$ kJ.`, r`$mgh=K$: $h=\frac{200\,000}{10\,000}$.`],
          answer: r`$K=200$ kJ, equivalente a cair de $20$ m`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$K$ de $2$ kg a $3$ m/s.`, r`$\frac12mv^2$.`, [r`$\frac12\cdot2\cdot9$.`], r`$9$ J`),
      ex(r`$U_g$ de $5$ kg a $10$ m de altura ($g=10$).`, r`$mgh$.`, [r`$5\cdot10\cdot10$.`], r`$500$ J`),
      ex(r`Mola de $k=400$ N/m comprimida $0{,}1$ m. Energia?`, r`$\frac12kx^2$.`, [r`$200\cdot0{,}01$.`], r`$2$ J`),
      ex(r`Se a velocidade triplica, a energia cinética fica quantas vezes maior?`, r`Quadrado.`, [r`$3^2$.`], r`$9$ vezes`),
      ex(r`Energia potencial pode ser negativa?`, r`Depende da referência.`, [r`Abaixo do nível escolhido como zero, $mgh<0$.`], r`Sim, depende do nível de referência`),
    ],
    [
      ex(r`Corpo com $K=50$ J e $m=4$ kg. Velocidade?`, r`$v=\sqrt{2K/m}$.`, [r`$\sqrt{25}$.`], r`$5$ m/s`),
      ex(r`Variação de $U_g$ ao subir $3$ andares ($9$ m) uma pessoa de $70$ kg ($g=10$).`, r`$mg\Delta h$.`, [r`$70\cdot10\cdot9$.`], r`$6300$ J`),
      ex(r`Energia para esticar uma mola de $0{,}1$ m para $0{,}2$ m ($k=100$ N/m).`, r`Diferença de $\frac12kx^2$.`, [r`$50(0{,}04-0{,}01)$.`], r`$1{,}5$ J`),
      ex(r`Bala de $10$ g a $400$ m/s e bola de $0{,}5$ kg a $20$ m/s: qual tem mais energia?`, r`Calcule as duas.`, [r`$800$ J contra $100$ J.`], r`A bala ($800$ J)`),
      ex(r`Quanto vale $1$ kWh em joules?`, r`$1000\cdot3600$.`, [r`$3{,}6\times10^6$.`], r`$3{,}6$ MJ`),
    ],
    [
      ex(r`Mola de $k=200$ N/m tem $4$ J. Deformação?`, r`$x=\sqrt{2U/k}$.`, [r`$\sqrt{0{,}04}$.`], r`$0{,}2$ m`),
      ex(r`Duas molas em série ($k_1=100$, $k_2=300$ N/m) puxadas com $30$ N. Energia total armazenada?`, r`Mesma força; $U=\frac{F^2}{2k}$.`, [r`$\frac{900}{200}+\frac{900}{600}=4{,}5+1{,}5$.`], r`$6$ J`),
      ex(r`Energia potencial de uma corrente de $2$ m e $4$ kg pendurada verticalmente a partir do chão (ponta de baixo no chão, $g=10$).`, r`Centro de massa a $1$ m.`, [r`$4\cdot10\cdot1$.`], r`$40$ J`),
      ex(r`Um carro a $36$ km/h e outro a $72$ km/h com a mesma massa. Razão das energias?`, r`Velocidade dobra.`, [r`$2^2$.`], r`O segundo tem $4$ vezes mais`),
      ex(r`Energia cinética de translação da Terra ($6\times10^{24}$ kg, $30$ km/s).`, r`$\frac12mv^2$.`, [r`$0{,}5\cdot6\times10^{24}\cdot9\times10^8$.`], r`$2{,}7\times10^{33}$ J`),
    ],
    [
      ex(r`Mostre que $K=\frac{p^2}{2m}$, com $p=mv$.`, r`Substitua $v=p/m$.`, [r`$\frac12m\frac{p^2}{m^2}$.`], r`$K=p^2/2m$`),
      ex(r`Potencial gravitacional exata: $U=-\frac{GMm}{r}$. Mostre que perto da superfície $\Delta U\approx mgh$.`, r`$r=R+h$ com $h\ll R$.`, [r`$\Delta U=GMm\left(\frac1R-\frac1{R+h}\right)=\frac{GMmh}{R(R+h)}\approx\frac{GMm}{R^2}h$.`], r`$\Delta U\approx mgh$ com $g=GM/R^2$`),
      ex(r`Energia potencial de uma mola com massa pendurada em equilíbrio: mostre que, medindo $x$ a partir do equilíbrio, $U_{total}=\frac12kx^2+$ constante.`, r`Some elástica e gravitacional.`, [r`$\frac12k(x_0+x)^2-mgx$ com $kx_0=mg$: os termos lineares se cancelam.`], r`$U=\frac12kx^2+\frac12kx_0^2$`),
      ex(r`Um corpo tem $K=100$ J; sua velocidade aumenta $10\%$. Nova energia?`, r`$1{,}1^2$.`, [r`$100\cdot1{,}21$.`], r`$121$ J`),
      ex(r`Uma pessoa de $60$ kg sobe uma montanha de $1000$ m. Quantas calorias de energia potencial ganha? ($1$ cal $=4{,}18$ J, $g=10$)`, r`$mgh$ e converta.`, [r`$6\times10^5$ J $/4{,}18$.`], r`$\approx144$ kcal`),
    ],
  ],
  moreTopics: [],
};

export const f1ConservacaoEnergia: Lesson = {
  slug: "conservacao-de-energia",
  title: "Conservação de Energia",
  summary: "Conservação da energia mecânica, energia dissipada por atrito e potência.",
  goals: [
    "Aplicar a conservação da energia mecânica",
    "Incluir o trabalho do atrito como energia dissipada",
    "Calcular potência e rendimento",
  ],
  sections: [
    {
      id: "conservacao",
      title: "Energia mecânica",
      blocks: [
        {
          type: "formula",
          title: "Conservação",
          text: r`$$E=K+U,\qquad K_i+U_i=K_f+U_f\quad\text{(só forças conservativas)}$$ Com atrito: $K_i+U_i=K_f+U_f+|W_{at}|$, e a energia "perdida" vira calor.`,
        },
        {
          type: "text",
          text: r`Use energia quando só interessam o início e o fim: o caminho não importa. A velocidade ao fim de um tobogã sem atrito, por exemplo, só depende da altura: $v=\sqrt{2gh}$.`,
        },
        {
          type: "formula",
          title: "Potência",
          text: r`$$P=\frac{W}{\Delta t}=\vec F\cdot\vec v,\qquad \eta=\frac{P_{útil}}{P_{total}}$$ Unidade: watt ($1$ W $=1$ J/s); $1$ cv $\approx735$ W.`,
        },
        {
          type: "example",
          statement: r`Bloco solto de $5$ m de altura num tobogã sem atrito entra num trecho plano com $\mu_c=0{,}5$. Que distância percorre no plano até parar?`,
          steps: [r`Energia no fim da rampa: $mgh$.`, r`Atrito tira $\mu mgd$: $mgh=\mu mgd$.`, r`$d=\frac{h}{\mu}$.`],
          answer: r`$10$ m`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Objeto cai de $20$ m do repouso ($g=10$). Velocidade ao chegar?`, r`$\sqrt{2gh}$.`, [r`$\sqrt{400}$.`], r`$20$ m/s`),
      ex(r`Bola lançada para cima a $10$ m/s ($g=10$). Altura máxima por energia?`, r`$h=v^2/2g$.`, [r`$100/20$.`], r`$5$ m`),
      ex(r`Mola de $k=100$ N/m comprimida $0{,}2$ m lança um bloco de $0{,}5$ kg (sem atrito). Velocidade?`, r`$\frac12kx^2=\frac12mv^2$.`, [r`$v^2=\frac{100\cdot0{,}04}{0{,}5}=8$.`], r`$\approx2{,}83$ m/s`),
      ex(r`Motor faz $6000$ J em $1$ min. Potência?`, r`$W/t$.`, [r`$6000/60$.`], r`$100$ W`),
      ex(r`Motor recebe $1000$ W e entrega $800$ W. Rendimento?`, r`Útil/total.`, [r`$0{,}8$.`], r`$80\%$`),
    ],
    [
      ex(r`Pêndulo solto de $0{,}8$ m acima do ponto mais baixo ($g=10$). Velocidade no ponto mais baixo?`, r`$\sqrt{2gh}$.`, [r`$\sqrt{16}$.`], r`$4$ m/s`),
      ex(r`Carrinho de montanha-russa a $5$ m/s no topo de $20$ m. Velocidade no vale ($0$ m), sem atrito ($g=10$)?`, r`$v^2=v_0^2+2gh$.`, [r`$25+400$.`], r`$\approx20{,}6$ m/s`),
      ex(r`Bloco de $2$ kg desliza $5$ m num piso com $\mu_c=0{,}2$ ($g=10$). Energia dissipada?`, r`$\mu mgd$.`, [r`$0{,}2\cdot20\cdot5$.`], r`$20$ J`),
      ex(r`Guindaste ergue $500$ kg a $10$ m em $20$ s ($g=10$). Potência útil?`, r`$mgh/t$.`, [r`$\frac{50\,000}{20}$.`], r`$2500$ W`),
      ex(r`Carro com força de tração de $2000$ N a $25$ m/s. Potência?`, r`$Fv$.`, [r`$2000\cdot25$.`], r`$50$ kW`),
    ],
    [
      ex(r`Menor altura de onde soltar um carrinho para completar um loop de raio $R$ sem atrito.`, r`No topo, $v^2=gR$.`, [r`$mgh=mg\,2R+\frac12mgR$.`], r`$h=2{,}5R$`),
      ex(r`Bloco de $1$ kg a $4$ m/s comprime uma mola de $k=400$ N/m (sem atrito). Compressão máxima?`, r`$\frac12mv^2=\frac12kx^2$.`, [r`$x^2=\frac{16}{400}$.`], r`$0{,}2$ m`),
      ex(r`Esquiador de $60$ kg desce $30$ m de desnível e chega a $20$ m/s ($g=10$). Energia dissipada?`, r`$mgh-\frac12mv^2$.`, [r`$18\,000-12\,000$.`], r`$6000$ J`),
      ex(r`Bloco solto de uma mola comprimida $0{,}1$ m ($k=800$ N/m), $m=0{,}5$ kg, sobe um plano sem atrito. Altura máxima ($g=10$)?`, r`$\frac12kx^2=mgh$.`, [r`$4=5h$.`], r`$0{,}8$ m`),
      ex(r`Bomba eleva $1000$ L de água a $15$ m em $5$ min com rendimento $60\%$ ($g=10$). Potência consumida?`, r`$P_{útil}=mgh/t$.`, [r`$\frac{150\,000}{300}=500$ W; $/0{,}6$.`], r`$\approx833$ W`),
    ],
    [
      ex(r`Bloco solto no topo de uma semiesfera lisa de raio $R$. Em que altura (acima do centro) perde contato?`, r`$N=0$: $mg\cos\theta=\frac{mv^2}R$ e $v^2=2gR(1-\cos\theta)$.`, [r`$\cos\theta=2(1-\cos\theta)$: $\cos\theta=\frac23$.`], r`$h=\frac23R$`),
      ex(r`Bloco de $m$ cai de altura $h$ sobre uma mola vertical $k$. Compressão máxima?`, r`$mg(h+x)=\frac12kx^2$.`, [r`$kx^2-2mgx-2mgh=0$.`], r`$x=\frac{mg+\sqrt{m^2g^2+2mghk}}{k}$`),
      ex(r`Pêndulo de comprimento $L$ solto na horizontal. Tração no ponto mais baixo?`, r`$v^2=2gL$; $T-mg=\frac{mv^2}L$.`, [r`$T=mg+2mg$.`], r`$T=3mg$`),
      ex(r`Carro de $1000$ kg sobe uma rampa de $5\%$ a $20$ m/s com perdas de $500$ N ($g=10$). Potência necessária?`, r`$F=mg\sin\theta+500$, com $\sin\theta\approx0{,}05$.`, [r`$F=500+500=1000$ N; $P=1000\cdot20$.`], r`$20$ kW`),
      ex(r`Pêndulo de fio $L$ com prego a $L/2$ abaixo do ponto de suspensão. De que ângulo soltar para a massa completar a volta em torno do prego?`, r`Loop de raio $L/2$: precisa de altura $2{,}5\cdot\frac L2$ acima do ponto mais baixo.`, [r`$L(1-\cos\theta)=1{,}25L$: $\cos\theta=-0{,}25$.`], r`$\theta\approx104{,}5°$ (acima da horizontal)`),
    ],
  ],
  moreTopics: [],
};

export const f1Trabalho: Lesson = {
  slug: "trabalho",
  title: "Trabalho",
  summary: "Trabalho de força constante e variável, teorema trabalho-energia e trabalho de molas e do peso.",
  goals: [
    "Calcular o trabalho de forças constantes e variáveis",
    "Aplicar o teorema trabalho-energia cinética",
    "Calcular trabalho pela área do gráfico força-posição",
  ],
  sections: [
    {
      id: "trabalho",
      title: "Trabalho e energia cinética",
      blocks: [
        {
          type: "formula",
          title: "Definição",
          text: r`$$W=\vec F\cdot\vec d=Fd\cos\phi,\qquad W=\int_{x_1}^{x_2}F(x)\,dx$$ Força a favor do movimento: $W>0$; contra: $W<0$; perpendicular (como a normal ou a centrípeta): $W=0$.`,
        },
        {
          type: "formula",
          title: "Teorema trabalho-energia",
          text: r`$$W_{total}=\Delta K=\tfrac12mv_f^2-\tfrac12mv_i^2$$`,
        },
        {
          type: "list",
          items: [
            r`Trabalho do peso: $W_P=-mg\Delta h$ (subindo, negativo).`,
            r`Trabalho da mola de $x_1$ a $x_2$: $W=-\frac12k(x_2^2-x_1^2)$.`,
            r`No gráfico $F\times x$, o trabalho é a área sob a curva.`,
          ],
        },
        {
          type: "example",
          statement: r`Força de $50$ N a $60°$ da horizontal arrasta uma caixa $4$ m. Trabalho da força?`,
          steps: [r`$W=50\cdot4\cdot\cos60°$.`],
          answer: r`$100$ J`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Força de $10$ N na direção do deslocamento de $3$ m. Trabalho?`, r`$Fd$.`, [r`$30$.`], r`$30$ J`),
      ex(r`Trabalho da normal num bloco que desliza num piso horizontal.`, r`Perpendicular.`, [r`$\cos90°=0$.`], r`Zero`),
      ex(r`Trabalho do peso de $2$ kg descendo $5$ m ($g=10$).`, r`$mgh$, positivo.`, [r`$2\cdot10\cdot5$.`], r`$100$ J`),
      ex(r`Atrito de $8$ N num deslocamento de $5$ m.`, r`Contra o movimento.`, [r`$-8\cdot5$.`], r`$-40$ J`),
      ex(r`Trabalho total sobre um carro que vai de $10$ a $20$ m/s, $m=1000$ kg.`, r`$\Delta K$.`, [r`$500(400-100)$.`], r`$150$ kJ`),
    ],
    [
      ex(r`Trabalho para esticar uma mola de $k=300$ N/m em $0{,}2$ m.`, r`$\frac12kx^2$.`, [r`$150\cdot0{,}04$.`], r`$6$ J`),
      ex(r`$F=3x^2$ N de $x=0$ a $x=2$ m. Trabalho?`, r`Integre.`, [r`$x^3$ de $0$ a $2$.`], r`$8$ J`),
      ex(r`$\vec F=2\hat i+3\hat j$ N e $\vec d=4\hat i-\hat j$ m. Trabalho?`, r`Produto escalar.`, [r`$8-3$.`], r`$5$ J`),
      ex(r`Bloco de $2$ kg a $6$ m/s para por atrito. Trabalho do atrito?`, r`$\Delta K$.`, [r`$0-36$.`], r`$-36$ J`),
      ex(r`Gráfico $F\times x$: $F$ sobe linearmente de $0$ a $10$ N entre $0$ e $4$ m. Trabalho?`, r`Área do triângulo.`, [r`$\frac12\cdot4\cdot10$.`], r`$20$ J`),
    ],
    [
      ex(r`Bloco de $4$ kg do repouso, puxado por $20$ N por $5$ m com atrito de $8$ N. Velocidade final?`, r`$W_{total}=\Delta K$.`, [r`$(20-8)\cdot5=60=2v^2$.`], r`$\approx5{,}48$ m/s`),
      ex(r`Mola de $k=200$ N/m de $x=0{,}1$ a $x=0{,}3$ m. Trabalho da mola?`, r`$-\frac12k(x_2^2-x_1^2)$.`, [r`$-100(0{,}09-0{,}01)$.`], r`$-8$ J`),
      ex(r`Trabalho do peso ao levar $10$ kg por uma rampa de $5$ m de comprimento e $3$ m de altura ($g=10$).`, r`Só a altura importa.`, [r`$-10\cdot10\cdot3$.`], r`$-300$ J`),
      ex(r`Pêndulo em movimento circular: trabalho da tração?`, r`Tração perpendicular à velocidade.`, [r`Sempre perpendicular.`], r`Zero`),
      ex(r`$F=\frac{k}{x^2}$ de $x=a$ a $x=2a$. Trabalho?`, r`$\int kx^{-2}dx$.`, [r`$k\left(\frac1a-\frac1{2a}\right)$.`], r`$\frac{k}{2a}$`),
    ],
    [
      ex(r`Trabalho para tirar um satélite de $m$ da superfície ($R$) até o infinito.`, r`$\int_R^\infty\frac{GMm}{r^2}dr$.`, [r`$\frac{GMm}{R}=mgR$.`], r`$GMm/R$ ($=mgR$)`),
      ex(r`Corda de $L$ e massa $m$ pendurada da borda de uma mesa por inteiro. Trabalho para puxá-la toda de volta?`, r`Centro de massa sobe $L/2$.`, [r`$mg\frac L2$.`], r`$mgL/2$`),
      ex(r`$\vec F=y\hat i+x\hat j$ de $(0,0)$ a $(1,1)$ por qualquer caminho. Trabalho?`, r`$\vec F=\nabla(xy)$.`, [r`$W=xy\big|_{(0,0)}^{(1,1)}$.`], r`$1$ J (não depende do caminho)`),
      ex(r`$\vec F=-y\hat i+x\hat j$: trabalho numa volta no círculo unitário anti-horário.`, r`Parametrize $x=\cos t$, $y=\sin t$.`, [r`$\vec F\cdot d\vec r=(\sin^2t+\cos^2t)dt$; integre de $0$ a $2\pi$.`], r`$2\pi$ J (força não conservativa)`),
      ex(r`Um carro gasta trabalho para ir de $0$ a $v$ e de $v$ a $2v$. Razão entre os dois?`, r`$\Delta K$.`, [r`$\frac12mv^2$ e $\frac12m(4v^2-v^2)=\frac32mv^2$.`], r`O segundo custa $3$ vezes mais`),
    ],
  ],
  moreTopics: [],
};

export const f1ConservativasNao: Lesson = {
  slug: "forcas-conservativas-e-nao-conservativas",
  title: "Forças Conservativas e não Conservativas",
  summary: "Definição de força conservativa, energia potencial associada, trabalho das forças dissipativas.",
  goals: [
    "Reconhecer forças conservativas pelo trabalho em caminhos fechados",
    "Associar energia potencial a forças conservativas",
    "Aplicar o balanço com forças não conservativas",
  ],
  sections: [
    {
      id: "definicao",
      title: "Definição",
      blocks: [
        {
          type: "text",
          text: r`Uma força é **conservativa** se o trabalho que ela faz entre dois pontos **não depende do caminho** (equivalente: trabalho zero em qualquer caminho fechado). Exemplos: peso, força elástica, força elétrica e gravitacional. **Não conservativas:** atrito, arraste, forças de motores e de pessoas.`,
        },
        {
          type: "formula",
          title: "Energia potencial e balanço",
          text: r`$$W_c=-\Delta U,\qquad W_{nc}=\Delta K+\Delta U=\Delta E_{mec}$$ O trabalho das não conservativas mede quanto a energia mecânica mudou.`,
        },
        {
          type: "text",
          text: r`Em 3D, uma força é conservativa se $\nabla\times\vec F=\vec 0$ (num domínio sem buracos). Aí existe $U$ com $\vec F=-\nabla U$.`,
        },
        {
          type: "example",
          statement: r`Caixa de $10$ kg arrastada $10$ m num piso ($\mu_c=0{,}3$, $g=10$) indo e voltando ao ponto inicial. Trabalho do peso e do atrito no percurso todo?`,
          steps: [r`Peso: mesma altura no início e fim: $W=0$.`, r`Atrito: $-30$ N em cada trecho de $10$ m: $-300$ J $\times2$.`],
          answer: r`Peso: $0$; atrito: $-600$ J`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`O atrito é conservativo?`, r`Trabalho num caminho fechado.`, [r`Sempre negativo, não volta.`], r`Não`),
      ex(r`O peso é conservativo?`, r`Depende só da altura.`, [r`$W=-mg\Delta h$, independente do caminho.`], r`Sim`),
      ex(r`Trabalho do peso num caminho fechado.`, r`Mesma altura.`, [r`$\Delta h=0$.`], r`Zero`),
      ex(r`Se $W_{nc}=-50$ J, o que acontece com a energia mecânica?`, r`$\Delta E=W_{nc}$.`, [r`Diminui $50$ J.`], r`Diminui $50$ J`),
      ex(r`Cite duas forças conservativas.`, r`Têm energia potencial.`, [r`Peso e força elástica (também elétrica e gravitacional).`], r`Peso e força elástica`),
    ],
    [
      ex(r`Uma pessoa ergue $20$ kg a $1$ m com velocidade constante ($g=10$). Trabalho dela e do peso?`, r`$\Delta K=0$.`, [r`Peso: $-200$ J; pessoa: $+200$ J.`], r`Pessoa $+200$ J, peso $-200$ J`),
      ex(r`Bloco de $1$ kg solto de $5$ m chega a $8$ m/s ($g=10$). $W_{nc}$?`, r`$\Delta E$.`, [r`$32-50$.`], r`$-18$ J`),
      ex(r`$U(x)=3x^2$ J. Força?`, r`$F=-dU/dx$.`, [r`$-6x$.`], r`$F=-6x$ N`),
      ex(r`Força de motor empurra um carro de $1000$ kg de $0$ a $10$ m/s numa subida de $5$ m, sem atrito ($g=10$). Trabalho do motor?`, r`$\Delta K+\Delta U$.`, [r`$50\,000+50\,000$.`], r`$100$ kJ`),
      ex(r`O trabalho de uma força num caminho fechado é $3$ J. Ela é conservativa?`, r`Teria de ser zero.`, [r`Não é.`], r`Não`),
    ],
    [
      ex(r`$U(x,y)=x^2y$. Ache $\vec F$.`, r`$-\nabla U$.`, [r`$-(2xy\hat i+x^2\hat j)$.`], r`$\vec F=-2xy\hat i-x^2\hat j$`),
      ex(r`$\vec F=2x\hat i+2y\hat j$ é conservativa? Ache $U$.`, r`Rotacional e integração.`, [r`$\partial_xF_y=\partial_yF_x=0$; $U=-(x^2+y^2)$.`], r`Sim, $U=-(x^2+y^2)$`),
      ex(r`$\vec F=y\hat i-x\hat j$ é conservativa?`, r`$\partial_xF_y$ contra $\partial_yF_x$.`, [r`$-1\ne1$.`], r`Não`),
      ex(r`Bloco desliza num trilho com trechos com atrito; sai de $4$ m com $v=0$ e para num trecho plano a $1$ m de altura ($g=10$, $m=2$ kg). Energia dissipada?`, r`$\Delta E$.`, [r`$mg(4-1)$.`], r`$60$ J`),
      ex(r`Por que a força magnética não muda a energia cinética de uma carga?`, r`$\vec F\perp\vec v$.`, [r`Força sempre perpendicular à velocidade: trabalho zero.`], r`Porque é sempre perpendicular à velocidade`),
    ],
    [
      ex(r`Mostre que uma força central $\vec F=f(r)\hat r$ é conservativa.`, r`Ache $U(r)$.`, [r`$U(r)=-\int f(r)\,dr$; então $-\nabla U=f(r)\hat r$.`], r`Existe $U(r)$ com $\vec F=-\nabla U$`),
      ex(r`Trabalho de $\vec F=x^2\hat i+xy\hat j$ de $(0,0)$ a $(1,1)$: pela reta $y=x$ e pelo caminho que vai a $(1,0)$ e sobe.`, r`Compare os dois.`, [r`Reta: $\int_0^1(t^2+t^2)dt=\frac23$.`, r`Outro: $\int_0^1x^2dx+\int_0^1y\,dy=\frac13+\frac12=\frac56$.`], r`$\frac23$ e $\frac56$: não conservativa`),
      ex(r`Para uma força dissipativa como o arraste, por que não se define energia potencial?`, r`Depende do caminho e da velocidade.`, [r`O trabalho depende do caminho e do tempo; não existe função só da posição.`], r`O trabalho depende do caminho, não só das posições`),
      ex(r`Um carro freia a $20$ m/s até parar. Em que se transforma a energia cinética?`, r`Forças não conservativas.`, [r`Em energia térmica dos freios e pneus (calor), e um pouco de som.`], r`Calor (energia térmica) nos freios`),
      ex(r`Prove que o trabalho de uma força conservativa entre A e B independe do caminho, se o trabalho em todo caminho fechado é zero.`, r`Junte dois caminhos num laço.`, [r`Caminho 1 de A a B mais caminho 2 de B a A é fechado: $W_1-W_2=0$.`], r`$W_1=W_2$`),
    ],
  ],
  moreTopics: [],
};

export const f1EnergiaForca: Lesson = {
  slug: "relacionando-energia-potencial-e-forca",
  title: "Relacionando Energia Potencial e Força",
  summary: "Força como derivada da energia potencial, curvas de energia, pontos de equilíbrio e pontos de retorno.",
  goals: [
    "Obter a força a partir de U(x)",
    "Ler gráficos de energia potencial",
    "Classificar equilíbrios como estável, instável ou neutro",
  ],
  sections: [
    {
      id: "curvas",
      title: "Força e curvas de energia",
      blocks: [
        {
          type: "formula",
          title: "Força e gradiente",
          text: r`$$F(x)=-\frac{dU}{dx},\qquad \vec F=-\nabla U$$ A força aponta para onde $U$ diminui ("ladeira abaixo").`,
        },
        {
          type: "list",
          items: [
            r`**Equilíbrio:** $\frac{dU}{dx}=0$. **Estável** num mínimo ($U''>0$), **instável** num máximo ($U''<0$), **neutro** onde $U$ é plana.`,
            r`**Pontos de retorno:** onde $U(x)=E$; ali $K=0$ e o corpo inverte o sentido.`,
            r`Regiões com $U>E$ são proibidas: a partícula não chega lá.`,
            r`Perto de um mínimo, $U\approx U_0+\frac12U''(x_0)(x-x_0)^2$: oscila com $\omega=\sqrt{U''/m}$.`,
          ],
        },
        {
          type: "example",
          statement: r`$U(x)=x^3-3x$ (J). Ache os pontos de equilíbrio e classifique.`,
          steps: [r`$U'=3x^2-3=0$: $x=\pm1$.`, r`$U''=6x$: em $x=1$, $6>0$ (estável); em $x=-1$, $-6<0$ (instável).`],
          answer: r`$x=1$ estável e $x=-1$ instável`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$U=5x^2$. Força em $x=2$.`, r`$-dU/dx$.`, [r`$-10x$.`], r`$-20$ N`),
      ex(r`Num mínimo de $U(x)$, o equilíbrio é...`, r`Pequeno empurrão volta?`, [r`A força puxa de volta.`], r`Estável`),
      ex(r`Num máximo de $U(x)$, o equilíbrio é...`, r`Pequeno empurrão afasta.`, [r`A força afasta mais.`], r`Instável`),
      ex(r`$U$ constante numa região. Força?`, r`Derivada zero.`, [r`$F=0$.`], r`Zero (equilíbrio neutro)`),
      ex(r`O que é um ponto de retorno?`, r`$K=0$.`, [r`Onde $U=E$ e o corpo inverte o sentido.`], r`Onde $U=E$ e a velocidade se anula`),
    ],
    [
      ex(r`$U=4x^2-2x$. Equilíbrio?`, r`$U'=0$.`, [r`$8x-2=0$.`], r`$x=0{,}25$ m (estável)`),
      ex(r`$U=\frac12kx^2$ com $E=8$ J e $k=4$ N/m. Pontos de retorno?`, r`$U=E$.`, [r`$2x^2=8$.`], r`$x=\pm2$ m`),
      ex(r`$U=-\frac{a}{x}$ ($x>0$). Força?`, r`Derive.`, [r`$U'=\frac{a}{x^2}$; $F=-\frac{a}{x^2}$.`], r`$F=-a/x^2$ (atrativa)`),
      ex(r`$U=x^4-2x^2$. Equilíbrios?`, r`$4x^3-4x=0$.`, [r`$x=0$, $\pm1$; $U''=12x^2-4$.`], r`$x=\pm1$ estáveis e $x=0$ instável`),
      ex(r`Partícula de $2$ kg com $E=10$ J passa onde $U=6$ J. Velocidade?`, r`$K=E-U$.`, [r`$4=v^2$.`], r`$2$ m/s`),
    ],
    [
      ex(r`$U=x^2-4x+5$ e partícula de $1$ kg em torno do mínimo. Frequência angular de oscilação?`, r`$\omega=\sqrt{U''/m}$.`, [r`$U''=2$.`], r`$\sqrt2$ rad/s`),
      ex(r`$U(x,y)=3x^2+2y$. Força em $(1,1)$?`, r`$-\nabla U$.`, [r`$-(6x\hat i+2\hat j)$.`], r`$-6\hat i-2\hat j$ N`),
      ex(r`$U=x^3-3x$ e partícula com $E=1$ J partindo de $x=1$. Que regiões ela pode visitar?`, r`$U(x)\le1$.`, [r`$x^3-3x-1=0$ tem raízes $\approx-1{,}53$, $-0{,}35$, $1{,}88$.`], r`Entre $x\approx-0{,}35$ e $x\approx1{,}88$ (oscila em torno de $x=1$)`),
      ex(r`Potencial de Lennard-Jones $U=\frac{A}{r^{12}}-\frac{B}{r^6}$. Distância de equilíbrio?`, r`$U'=0$.`, [r`$-12Ar^{-13}+6Br^{-7}=0$: $r^6=\frac{2A}{B}$.`], r`$r_0=(2A/B)^{1/6}$`),
      ex(r`Uma bola num vale tem $U=mgh$ com $h=0{,}5x^2$. Que força aparece em $x=0{,}2$ ($m=1$, $g=10$)?`, r`$F=-mg\,dh/dx$.`, [r`$-10\cdot0{,}2$.`], r`$-2$ N (para o centro)`),
    ],
    [
      ex(r`Pêndulo: $U=mgL(1-\cos\theta)$. Equilíbrios e estabilidade.`, r`$U'=mgL\sin\theta$.`, [r`$\theta=0$ (mínimo) e $\theta=\pi$ (máximo).`], r`$\theta=0$ estável e $\theta=\pi$ instável`),
      ex(r`Pequenas oscilações de $U=U_0\left(\frac{x^2}{a^2}-1\right)^2$ em torno de $x=a$, massa $m$.`, r`$U''(a)$.`, [r`$U'=\frac{4U_0x}{a^2}\left(\frac{x^2}{a^2}-1\right)$; $U''(a)=\frac{8U_0}{a^2}$.`], r`$\omega=\sqrt{8U_0/(ma^2)}$`),
      ex(r`Massa entre duas molas iguais de comprimento natural $L_0$ esticadas entre paredes a $2L$. Para deslocamento transversal $y$ pequeno, a força é linear?`, r`Se $L=L_0$, sem pré-tensão.`, [r`Com tensão $T$ inicial, $F\approx-\frac{2T}{L}y$ (linear).`, r`Sem pré-tensão ($L=L_0$), $F\propto y^3$.`], r`Linear se houver pré-tensão; cúbica se não houver`),
      ex(r`Mostre que, em 1D, todo movimento num poço de potencial é periódico entre os pontos de retorno.`, r`Energia conservada.`, [r`$v=\pm\sqrt{2(E-U)/m}$; a partícula vai e volta entre os pontos com $U=E$.`, r`O tempo de ida é $\int\frac{dx}{v}$, finito se $U'\neq0$ nos retornos.`], r`Oscila entre os pontos de retorno com período $2\int dx/v$`),
      ex(r`Uma partícula com $E$ exatamente igual ao máximo de $U$ chega a esse máximo em tempo finito?`, r`Perto do máximo, $E-U\approx\frac12|U''|(x-x_0)^2$.`, [r`$\int\frac{dx}{|x-x_0|}$ diverge.`], r`Não: leva tempo infinito`),
    ],
  ],
  moreTopics: [],
};
