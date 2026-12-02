import { ex, r } from "../algebra-linear/helpers";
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
      id: "impulso",
      title: "Momento e impulso",
      blocks: [
        {
          type: "formula",
          title: "Definições",
          text: r`$$\vec p=m\vec v,\qquad \vec J=\int\vec F\,dt=\vec F_m\Delta t,\qquad \vec J=\Delta\vec p$$ A segunda lei na forma geral é $\vec F=\frac{d\vec p}{dt}$.`,
        },
        {
          type: "text",
          text: r`No gráfico $F\times t$, o impulso é a **área**. Para o mesmo impulso, aumentar o tempo de contato reduz a força média: é a ideia do airbag, do capacete e de dobrar os joelhos ao pular.`,
        },
        {
          type: "example",
          statement: r`Bola de $0{,}4$ kg chega a $10$ m/s numa parede e volta a $8$ m/s. Contato de $0{,}02$ s. Impulso e força média?`,
          steps: [r`Com o sentido de volta positivo: $\Delta p=0{,}4(8-(-10))=7{,}2$ kg·m/s.`, r`$F_m=\frac{7{,}2}{0{,}02}$.`],
          answer: r`$J=7{,}2$ N·s e $F_m=360$ N`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Momento de $3$ kg a $4$ m/s.`, r`$mv$.`, [r`$12$.`], r`$12$ kg·m/s`),
      ex(r`Força de $50$ N por $0{,}2$ s. Impulso?`, r`$F\Delta t$.`, [r`$10$.`], r`$10$ N·s`),
      ex(r`Impulso para levar $2$ kg do repouso a $5$ m/s.`, r`$\Delta p$.`, [r`$2\cdot5$.`], r`$10$ N·s`),
      ex(r`Por que o airbag diminui a força sobre o passageiro?`, r`Mesmo $\Delta p$.`, [r`Aumenta o tempo de parada; $F=\Delta p/\Delta t$ cai.`], r`Aumenta o tempo de contato`),
      ex(r`Unidade de impulso no SI.`, r`N·s.`, [r`Igual a kg·m/s.`], r`N·s (kg·m/s)`),
    ],
    [
      ex(r`Bola de $0{,}15$ kg a $40$ m/s é rebatida de volta a $50$ m/s em $1$ ms. Força média?`, r`$\Delta p=0{,}15\cdot90$.`, [r`$\frac{13{,}5}{0{,}001}$.`], r`$13{,}5$ kN`),
      ex(r`Gráfico $F\times t$: triângulo de pico $200$ N e base $0{,}1$ s. Impulso?`, r`Área.`, [r`$\frac12\cdot0{,}1\cdot200$.`], r`$10$ N·s`),
      ex(r`Bola de $0{,}5$ kg cai de $5$ m e para no chão em $0{,}05$ s, sem quicar ($g=10$). Força média do chão?`, r`$v=10$ m/s; inclua o peso.`, [r`$F_m-mg=\frac{5}{0{,}05}=100$.`], r`$105$ N`),
      ex(r`Carro de $1000$ kg a $20$ m/s bate e para em $0{,}1$ s. Força média?`, r`$\Delta p/\Delta t$.`, [r`$\frac{20\,000}{0{,}1}$.`], r`$2\times10^5$ N`),
      ex(r`$F=6t$ N de $0$ a $2$ s num corpo de $3$ kg parado. Velocidade final?`, r`$J=\int F\,dt$.`, [r`$J=3t^2\big|_0^2=12$.`], r`$4$ m/s`),
    ],
    [
      ex(r`Bola de $0{,}2$ kg bate a $10$ m/s a $60°$ da normal numa parede e sai com o mesmo ângulo e velocidade. Impulso?`, r`Só a componente normal inverte.`, [r`$\Delta p=2mv\cos60°=2\cdot0{,}2\cdot10\cdot0{,}5$.`], r`$2$ N·s, perpendicular à parede`),
      ex(r`Mangueira lança $2$ kg/s de água a $10$ m/s contra uma parede (a água para). Força na parede?`, r`$F=\dot m v$.`, [r`$2\cdot10$.`], r`$20$ N`),
      ex(r`Corpo de $2$ kg a $3\hat i$ m/s recebe impulso $4\hat j$ N·s. Nova velocidade?`, r`$\vec v=\vec v_0+\vec J/m$.`, [r`$3\hat i+2\hat j$.`], r`$3\hat i+2\hat j$ m/s ($\approx3{,}6$ m/s)`),
      ex(r`Pessoa de $70$ kg pula de $1{,}25$ m e dobra os joelhos, parando em $0{,}2$ s ($g=10$). Força média nas pernas?`, r`$v=5$ m/s.`, [r`$\frac{70\cdot5}{0{,}2}+700$.`], r`$2450$ N`),
      ex(r`Se ela não dobrar os joelhos e parar em $0{,}01$ s?`, r`Mesmo $\Delta p$.`, [r`$\frac{350}{0{,}01}+700$.`], r`$35{,}7$ kN (perigoso)`),
    ],
    [
      ex(r`Areia cai a $0{,}5$ kg/s numa esteira que anda a $2$ m/s. Força para manter a esteira com velocidade constante?`, r`$F=\dot m v$.`, [r`$0{,}5\cdot2$.`], r`$1$ N`),
      ex(r`Potência dessa força e taxa de aumento da energia cinética da areia. Por que diferem?`, r`$P=Fv$; $\frac{dK}{dt}=\frac12\dot mv^2$.`, [r`$P=2$ W; $dK/dt=1$ W.`, r`A diferença vai para o atrito que acelera a areia (calor).`], r`$2$ W contra $1$ W; metade vira calor`),
      ex(r`Corrente de massa $\lambda$ por metro é solta com a ponta tocando uma balança. Mostre que, quando um comprimento $y$ já caiu, a balança marca $3\lambda yg$.`, r`Peso do que está na balança + taxa de momento que chega.`, [r`Peso: $\lambda yg$. Velocidade dos elos chegando: $v^2=2gy$.`, r`$\frac{dp}{dt}=\lambda v^2=2\lambda gy$.`], r`$3\lambda gy$`),
      ex(r`Foguete lança gás a $u=2000$ m/s em relação a ele a $10$ kg/s. Empuxo?`, r`$F=u\dot m$.`, [r`$2000\cdot10$.`], r`$20$ kN`),
      ex(r`Equação do foguete: velocidade final ao queimar de $m_0$ até $m_f$, sem gravidade.`, r`$dv=-u\frac{dm}m$.`, [r`Integre de $m_0$ a $m_f$.`], r`$\Delta v=u\ln(m_0/m_f)$`),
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
      id: "conservacao",
      title: "Sistema isolado",
      blocks: [
        {
          type: "formula",
          title: "Conservação",
          text: r`$$\sum\vec F_{ext}=\vec 0\ \Rightarrow\ \vec P=\sum m_i\vec v_i=\text{constante}$$ As forças internas (entre as partes do sistema) aparecem aos pares e não mudam o momento total.`,
        },
        {
          type: "list",
          items: [
            r`Se só a componente horizontal das forças externas é zero, conserva-se só $P_x$.`,
            r`Em choques rápidos, forças externas finitas (peso, atrito) fazem impulso desprezível: o momento se conserva durante o choque.`,
            r`**Explosão:** começa parado, $\vec P=0$; as partes saem com momentos opostos.`,
          ],
        },
        {
          type: "example",
          statement: r`Canhão de $500$ kg dispara um projétil de $5$ kg a $300$ m/s. Velocidade de recuo?`,
          steps: [r`$0=5\cdot300+500V$.`],
          answer: r`$V=-3$ m/s (recua a $3$ m/s)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Patinadores de $50$ e $70$ kg parados se empurram; o de $50$ sai a $1{,}4$ m/s. Velocidade do outro?`, r`$0=50\cdot1{,}4-70v$.`, [r`$v=1$.`], r`$1$ m/s no sentido oposto`),
      ex(r`Rifle de $4$ kg dispara bala de $10$ g a $800$ m/s. Recuo?`, r`$4V=0{,}01\cdot800$.`, [r`$V=2$.`], r`$2$ m/s`),
      ex(r`O momento de um sistema se conserva se houver forças internas?`, r`Pares ação-reação.`, [r`Sim, desde que a resultante externa seja nula.`], r`Sim`),
      ex(r`Bomba parada explode em dois pedaços iguais. Se um sai a $10$ m/s para leste, e o outro?`, r`$\vec P=0$.`, [r`Mesmo módulo, oposto.`], r`$10$ m/s para oeste`),
      ex(r`Carrinho de $2$ kg a $3$ m/s recebe por cima um tijolo de $1$ kg (caindo vertical). Nova velocidade?`, r`Só $P_x$ conserva.`, [r`$6=3v$.`], r`$2$ m/s`),
    ],
    [
      ex(r`Pessoa de $60$ kg pula a $3$ m/s de um barco parado de $120$ kg. Velocidade do barco?`, r`$0=60\cdot3-120V$.`, [r`$V=1{,}5$.`], r`$1{,}5$ m/s no sentido oposto`),
      ex(r`Projétil a $20$ m/s explode em dois pedaços iguais; um fica parado. Velocidade do outro?`, r`$m\cdot20=\frac m2v$.`, [r`$v=40$.`], r`$40$ m/s`),
      ex(r`Corpo parado de $3$ kg explode em três de $1$ kg: um a $3\hat i$, outro a $4\hat j$ m/s. O terceiro?`, r`Soma zero.`, [r`$-(3\hat i+4\hat j)$.`], r`$-3\hat i-4\hat j$ m/s ($5$ m/s)`),
      ex(r`Vagão de $10$ t a $2$ m/s engata num de $5$ t parado. Velocidade do conjunto?`, r`$20=15v$.`, [r`$v=1{,}33$.`], r`$\approx1{,}33$ m/s`),
      ex(r`Astronauta de $80$ kg parado joga uma chave de $0{,}5$ kg a $8$ m/s. Velocidade dele?`, r`$80V=4$.`, [r`$V=0{,}05$.`], r`$0{,}05$ m/s no sentido oposto`),
    ],
    [
      ex(r`Pessoa de $60$ kg anda $4$ m num barco de $140$ kg (sem atrito com a água). Quanto o barco anda?`, r`Centro de massa fixo: $60(4-d)=140d$.`, [r`$240=200d$.`], r`$1{,}2$ m no sentido oposto`),
      ex(r`Granada a $10$ m/s para leste explode em dois pedaços de mesma massa; um vai para o norte a $10$ m/s. E o outro?`, r`$2m\cdot10\hat i=m\cdot10\hat j+m\vec v$.`, [r`$\vec v=20\hat i-10\hat j$.`], r`$\approx22{,}4$ m/s, $26{,}6°$ ao sul do leste`),
      ex(r`Projétil lançado a $20$ m/s a $45°$ explode no topo em dois pedaços iguais; um cai na vertical. Onde cai o outro? ($g=10$)`, r`No topo, $v_x=14{,}1$; o outro sai com $28{,}3$.`, [r`Alcance normal $40$ m; topo a $20$ m.`, r`Tempo de queda igual ao de subida: o outro anda $2\cdot20=40$ m depois do topo.`], r`A $60$ m do lançamento`),
      ex(r`Bala de $20$ g atravessa um bloco de $1$ kg parado: entra a $500$ e sai a $300$ m/s. Velocidade do bloco?`, r`$0{,}02\cdot500=0{,}02\cdot300+1\cdot V$.`, [r`$V=4$.`], r`$4$ m/s`),
      ex(r`Carrinho de $10$ kg a $2$ m/s; uma pessoa de $50$ kg pula nele correndo a $4$ m/s no mesmo sentido. Velocidade final?`, r`$20+200=60v$.`, [r`$v=3{,}67$.`], r`$\approx3{,}67$ m/s`),
    ],
    [
      ex(r`Núcleo parado ($m$) decai em partícula alfa ($4$ u) e núcleo filho ($222$ u). Que fração da energia cinética fica com a alfa?`, r`Momentos iguais: $K\propto1/m$.`, [r`$\frac{K_\alpha}{K_{total}}=\frac{222}{226}$.`], r`$\approx98\%$`),
      ex(r`Duas pessoas de $m$ num carrinho de $M$ sem atrito pulam para trás com velocidade $u$ relativa ao carrinho: juntas ou uma de cada vez. Qual deixa o carrinho mais rápido?`, r`Faça os dois casos.`, [r`Juntas: $V=\frac{2mu}{M+2m}$.`, r`Uma de cada vez: $\frac{mu}{M+2m}+\frac{mu}{M+m}$, que é maior.`], r`Uma de cada vez`),
      ex(r`Bloco de $M$ numa mesa lisa com rampa curva; um bloquinho $m$ sobe a rampa a $v_0$. Altura máxima (sem atrito)?`, r`No topo, velocidades iguais; energia conservada.`, [r`$V=\frac{mv_0}{M+m}$.`, r`$\frac12mv_0^2=\frac12(M+m)V^2+mgh$.`], r`$h=\frac{v_0^2}{2g}\frac{M}{M+m}$`),
      ex(r`Corpo de $5$ kg a $8\hat i$ m/s explode em dois: $2$ kg com $10\hat j$ m/s. Velocidade do outro?`, r`$40\hat i=20\hat j+3\vec v$.`, [r`$\vec v=\frac{40\hat i-20\hat j}{3}$.`], r`$13{,}3\hat i-6{,}67\hat j$ m/s`),
      ex(r`Um homem num carrinho sem atrito joga bolas para trás continuamente. O carrinho acelera para a frente mesmo sem nada empurrar de fora. Por quê?`, r`Sistema homem+carrinho+bolas.`, [r`O momento total se conserva; as bolas levam momento para trás, o carrinho ganha para a frente.`], r`Como um foguete: momento total constante`),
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
      id: "tipos",
      title: "Tipos de colisão",
      blocks: [
        {
          type: "list",
          items: [
            r`Em **toda** colisão (sistema isolado) o momento se conserva.`,
            r`**Elástica:** energia cinética também se conserva.`,
            r`**Inelástica:** parte da energia vira calor e deformação.`,
            r`**Totalmente inelástica:** os corpos saem grudados; é a que mais perde energia.`,
          ],
        },
        {
          type: "formula",
          title: "Coeficiente de restituição",
          text: r`$$e=\frac{v_{2f}-v_{1f}}{v_{1i}-v_{2i}}$$ $e=1$ elástica; $e=0$ totalmente inelástica.`,
        },
        {
          type: "formula",
          title: "Elástica 1D com o alvo parado",
          text: r`$$v_{1f}=\frac{m_1-m_2}{m_1+m_2}v_{1i},\qquad v_{2f}=\frac{2m_1}{m_1+m_2}v_{1i}$$ Massas iguais trocam de velocidade.`,
        },
        {
          type: "example",
          statement: r`Pêndulo balístico: bala de $10$ g se aloja num bloco de $2$ kg, que sobe $5$ cm ($g=10$). Velocidade da bala?`,
          steps: [r`Depois do choque: $V=\sqrt{2gh}=1$ m/s.`, r`Choque: $0{,}01v=2{,}01\cdot1$.`],
          answer: r`$v=201$ m/s`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Bolas iguais, choque elástico frontal, uma parada. O que acontece?`, r`Massas iguais.`, [r`Trocam de velocidade.`], r`A que vinha para e a outra sai com a velocidade dela`),
      ex(r`Carro de $1000$ kg a $10$ m/s bate num parado de $1000$ kg e saem juntos. Velocidade?`, r`$10\,000=2000v$.`, [r`$5$.`], r`$5$ m/s`),
      ex(r`Energia perdida no choque anterior.`, r`Antes e depois.`, [r`$50\,000-25\,000$.`], r`$25$ kJ`),
      ex(r`Bola cai e volta com metade da velocidade. Coeficiente de restituição?`, r`Razão das velocidades.`, [r`$0{,}5$.`], r`$e=0{,}5$`),
      ex(r`Em que tipo de colisão a energia cinética se conserva?`, r`Definição.`, [r`Elástica.`], r`Elástica`),
    ],
    [
      ex(r`$2$ kg a $6$ m/s bate elasticamente em $1$ kg parado. Velocidades finais?`, r`Fórmulas do alvo parado.`, [r`$v_1=\frac13\cdot6=2$; $v_2=\frac43\cdot6=8$.`], r`$2$ m/s e $8$ m/s`),
      ex(r`$1$ kg a $6$ m/s bate elasticamente em $2$ kg parado.`, r`Agora $m_1<m_2$.`, [r`$v_1=-\frac13\cdot6=-2$; $v_2=\frac23\cdot6=4$.`], r`$-2$ m/s (volta) e $4$ m/s`),
      ex(r`$3$ kg a $4$ m/s e $1$ kg a $-4$ m/s colidem e grudam. Velocidade?`, r`$12-4=4v$.`, [r`$v=2$.`], r`$2$ m/s`),
      ex(r`Bola solta de $1{,}8$ m quica até $0{,}8$ m. Coeficiente de restituição?`, r`$e=\sqrt{h_2/h_1}$.`, [r`$\sqrt{0{,}444}$.`], r`$e\approx0{,}67$`),
      ex(r`Fração da energia perdida numa colisão totalmente inelástica com alvo parado de mesma massa.`, r`$K_f/K_i=\frac{m_1}{m_1+m_2}$.`, [r`$\frac12$ fica.`], r`$50\%$`),
    ],
    [
      ex(r`Choque com $e=0{,}5$: $2$ kg a $4$ m/s em $2$ kg parado. Velocidades finais?`, r`Momento e restituição.`, [r`$v_1+v_2=4$; $v_2-v_1=2$.`], r`$v_1=1$ e $v_2=3$ m/s`),
      ex(r`Bola de bilhar a $2$ m/s bate elasticamente (fora do centro) noutra igual parada; uma sai a $30°$. Ângulo e velocidade da outra?`, r`Massas iguais, elástica: saem a $90°$.`, [r`$v_1=2\cos30°=1{,}73$; $v_2=2\sin30°=1$.`], r`A outra sai a $60°$ do lado oposto, com $1$ m/s (a primeira com $1{,}73$ m/s)`),
      ex(r`Carro de $1500$ kg a $20$ m/s para leste bate num de $2500$ kg a $10$ m/s para norte; grudam. Velocidade final?`, r`Componente por componente.`, [r`$P_x=30\,000$; $P_y=25\,000$; $M=4000$.`, r`$v=\frac{\sqrt{30\,000^2+25\,000^2}}{4000}$.`], r`$\approx9{,}8$ m/s a $39{,}8°$ ao norte do leste`),
      ex(r`Nêutron (massa $1$) bate elasticamente de frente num núcleo de carbono parado (massa $12$). Fração de energia transferida?`, r`$\frac{4m_1m_2}{(m_1+m_2)^2}$.`, [r`$\frac{48}{169}$.`], r`$\approx28\%$`),
      ex(r`Bloco de $1$ kg a $5$ m/s bate em mola presa a um bloco de $4$ kg parado (mesa lisa). Compressão máxima com $k=400$ N/m?`, r`Na compressão máxima, velocidades iguais.`, [r`$V=1$ m/s; perda de $K$: $12{,}5-2{,}5=10$ J $=\frac12kx^2$.`], r`$x\approx0{,}22$ m`),
    ],
    [
      ex(r`Mostre que, num choque elástico 1D, a velocidade relativa se inverte: $v_{2f}-v_{1f}=-(v_{2i}-v_{1i})$.`, r`Use momento e energia, fatorando $a^2-b^2$.`, [r`$m_1(v_{1i}-v_{1f})=m_2(v_{2f}-v_{2i})$.`, r`$m_1(v_{1i}^2-v_{1f}^2)=m_2(v_{2f}^2-v_{2i}^2)$. Divida.`], r`$v_{1i}+v_{1f}=v_{2i}+v_{2f}$, isto é, $e=1$`),
      ex(r`Bola de basquete ($M$) com bola de tênis ($m\ll M$) em cima, soltas de $h$. Até que altura a de tênis sobe (choques elásticos)?`, r`A de basquete volta com $v$ e encontra a de tênis descendo com $v$.`, [r`No referencial da grande, a pequena chega a $2v$ e volta a $2v$; no solo, $3v$.`], r`$9h$`),
      ex(r`Dois corpos colidem e grudam. Mostre que a energia perdida é $\frac12\mu v_{rel}^2$, com $\mu=\frac{m_1m_2}{m_1+m_2}$.`, r`Separe em CM + relativo.`, [r`$K=\frac12Mv_{CM}^2+\frac12\mu v_{rel}^2$; depois do choque só resta a parte do CM.`], r`$\Delta K=\frac12\mu v_{rel}^2$`),
      ex(r`Pêndulo balístico com bala de $5$ g e bloco de $1$ kg num fio de $1$ m; o bloco sobe até $60°$ ($g=10$). Velocidade da bala?`, r`$h=L(1-\cos60°)=0{,}5$ m.`, [r`$V=\sqrt{10}=3{,}16$; $v=\frac{1{,}005}{0{,}005}\cdot3{,}16$.`], r`$\approx636$ m/s`),
      ex(r`Partícula de massa $m$ a $v$ bate elasticamente em outra de massa $M$ parada e sai a $90°$ da direção inicial. Que fração da energia ela perde?`, r`Conserve $p$ em $x$, $y$ e a energia.`, [r`$Mv_2\cos\phi=mv$; $Mv_2\sin\phi=mv_1$; $mv^2=mv_1^2+Mv_2^2$.`, r`$M^2v_2^2=m^2(v^2+v_1^2)$ leva a $v_1^2=v^2\frac{M-m}{M+m}$.`], r`Perde a fração $\frac{2m}{M+m}$ (exige $M>m$)`),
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
      id: "cm",
      title: "Posição e movimento do CM",
      blocks: [
        {
          type: "formula",
          title: "Centro de massa",
          text: r`$$\vec r_{CM}=\frac{\sum m_i\vec r_i}{\sum m_i},\qquad \vec r_{CM}=\frac1M\int\vec r\,dm$$ Corpo homogêneo com simetria: o CM fica no centro de simetria.`,
        },
        {
          type: "formula",
          title: "Movimento do CM",
          text: r`$$M\vec a_{CM}=\sum\vec F_{ext},\qquad \vec P=M\vec v_{CM}$$ O CM se move como uma partícula com toda a massa e todas as forças externas. Num projétil que explode, o CM segue a parábola original.`,
        },
        {
          type: "example",
          statement: r`Massas de $1$ kg em $(0,0)$, $2$ kg em $(3,0)$ e $3$ kg em $(0,4)$ m. Centro de massa?`,
          steps: [r`$x=\frac{0+6+0}{6}=1$.`, r`$y=\frac{0+0+12}{6}=2$.`],
          answer: r`$(1,\ 2)$ m`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$2$ kg em $x=0$ e $2$ kg em $x=4$ m. CM?`, r`Massas iguais.`, [r`Meio.`], r`$x=2$ m`),
      ex(r`$1$ kg em $x=0$ e $3$ kg em $x=4$ m. CM?`, r`Média ponderada.`, [r`$\frac{12}{4}$.`], r`$x=3$ m`),
      ex(r`Onde fica o CM de uma barra homogênea de $2$ m?`, r`Simetria.`, [r`No meio.`], r`A $1$ m de cada ponta`),
      ex(r`O CM de um anel fica dentro do material?`, r`Simetria.`, [r`No centro, onde não há massa.`], r`Não, fica no centro vazio`),
      ex(r`Corpos de $2$ kg a $3$ m/s e $1$ kg a $-3$ m/s. Velocidade do CM?`, r`$P/M$.`, [r`$\frac{6-3}{3}$.`], r`$1$ m/s`),
    ],
    [
      ex(r`Terra ($6\times10^{24}$ kg) e Lua ($7{,}4\times10^{22}$ kg) a $3{,}84\times10^8$ m. Distância do CM ao centro da Terra?`, r`$\frac{m_Ld}{M+m_L}$.`, [r`$\frac{7{,}4\times10^{22}\cdot3{,}84\times10^8}{6{,}07\times10^{24}}$.`], r`$\approx4{,}7\times10^6$ m (dentro da Terra)`),
      ex(r`Placa quadrada de lado $2$ com um quadrado de lado $1$ recortado num canto. CM (origem no canto oposto ao recorte)?`, r`Massa negativa para o recorte.`, [r`Placa: área $4$ em $(1,1)$; furo: área $1$ em $(1{,}5;1{,}5)$.`, r`$x=\frac{4-1{,}5}{3}$.`], r`$(0{,}83;\ 0{,}83)$`),
      ex(r`Projétil explode no ar em dois pedaços; um cai a $50$ m e outro (mesma massa) a $70$ m do lançamento. Onde cairia sem explodir (pedaços caindo ao mesmo tempo)?`, r`CM segue a parábola.`, [r`Média: $60$ m.`], r`$60$ m`),
      ex(r`Barra de $L$ com densidade $\lambda=kx$. CM?`, r`$\frac{\int x\lambda dx}{\int\lambda dx}$.`, [r`$\frac{kL^3/3}{kL^2/2}$.`], r`$x=\frac23L$`),
      ex(r`Duas massas de $1$ e $3$ kg ligadas por mola numa mesa lisa, puxadas por $8$ N. Aceleração do CM?`, r`$F_{ext}/M$.`, [r`$8/4$.`], r`$2$ m/s²`),
    ],
    [
      ex(r`CM de um semicírculo de arame (raio $R$).`, r`$\frac{1}{\pi R}\int R\sin\theta\,R\,d\theta$.`, [r`$\frac{2R^2}{\pi R}$.`], r`$y=\frac{2R}{\pi}$`),
      ex(r`CM de uma placa semicircular homogênea.`, r`Faixas horizontais.`, [r`$y=\frac{1}{\pi R^2/2}\int_0^Ry\,2\sqrt{R^2-y^2}\,dy=\frac{2}{\pi R^2}\cdot\frac23R^3$.`], r`$y=\frac{4R}{3\pi}$`),
      ex(r`Triângulo homogêneo com vértices $(0,0)$, $(3,0)$ e $(0,3)$. CM?`, r`Média dos vértices.`, [r`$\left(\frac{3}{3},\frac{3}{3}\right)$.`], r`$(1,\ 1)$`),
      ex(r`Cão de $10$ kg anda $8$ m num bote de $30$ kg (sem atrito). Quanto o cão se move em relação à margem?`, r`CM parado: $10d_c=30d_b$, $d_c+d_b=8$.`, [r`$d_c=6$.`], r`$6$ m`),
      ex(r`Escada de $10$ m e $20$ kg com uma pessoa de $80$ kg a $8$ m da base (ao longo da escada). CM do conjunto ao longo da escada?`, r`Média ponderada.`, [r`$\frac{20\cdot5+80\cdot8}{100}$.`], r`$7{,}4$ m da base`),
    ],
    [
      ex(r`CM de um cone sólido homogêneo de altura $h$ (medido do vértice).`, r`Discos de raio $\propto z$.`, [r`$\bar z=\frac{\int_0^hz\cdot z^2dz}{\int_0^hz^2dz}=\frac{h^4/4}{h^3/3}$.`], r`$\frac34h$ do vértice ($h/4$ da base)`),
      ex(r`CM de um hemisfério sólido de raio $R$ (a partir da base plana).`, r`Discos $\pi(R^2-z^2)dz$.`, [r`$\bar z=\frac{\int_0^Rz(R^2-z^2)dz}{\int_0^R(R^2-z^2)dz}=\frac{R^4/4}{2R^3/3}$.`], r`$\frac38R$`),
      ex(r`Corda de $L$ sobre uma mesa lisa com um pedaço $y$ pendurado. Ache a aceleração em função de $y$ e mostre que $y$ cresce exponencialmente.`, r`$\lambda L\ddot y=\lambda yg$.`, [r`$\ddot y=\frac gLy$: $y=y_0\cosh\left(\sqrt{g/L}\,t\right)$ partindo do repouso.`], r`$\ddot y=\frac gLy$, solução em cosseno hiperbólico`),
      ex(r`Quantas pilhas de dominós (de comprimento $L$) se pode empilhar com balanço máximo? Balanço total com $n$ peças.`, r`Cada peça avança $\frac{L}{2k}$.`, [r`O CM das $k$ de cima deve ficar sobre a borda da de baixo: avanços $\frac L2,\frac L4,\frac L6\ldots$`], r`$\frac L2\sum_{k=1}^n\frac1k$, que cresce sem limite`),
      ex(r`Mostre que $\vec P_{total}=M\vec v_{CM}$.`, r`Derive $M\vec r_{CM}=\sum m_i\vec r_i$.`, [r`$M\dot{\vec r}_{CM}=\sum m_i\vec v_i$.`], r`$\vec P=M\vec v_{CM}$`),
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
      id: "inercia",
      title: "Momento de inércia",
      blocks: [
        {
          type: "formula",
          title: "Definição e energia",
          text: r`$$I=\sum m_ir_i^2=\int r^2dm,\qquad K_{rot}=\tfrac12I\omega^2$$ $r$ é a distância ao **eixo**. O mesmo corpo tem $I$ diferente para eixos diferentes.`,
        },
        {
          type: "list",
          items: [
            r`Anel ou casca cilíndrica pelo eixo: $MR^2$. Disco ou cilindro maciço: $\frac12MR^2$.`,
            r`Esfera maciça: $\frac25MR^2$. Casca esférica: $\frac23MR^2$.`,
            r`Barra pelo centro: $\frac1{12}ML^2$; pela ponta: $\frac13ML^2$.`,
          ],
        },
        {
          type: "formula",
          title: "Eixos paralelos e rolamento",
          text: r`$$I=I_{CM}+Md^2,\qquad \text{rolando sem deslizar: } v_{CM}=\omega R,\quad K=\tfrac12Mv^2+\tfrac12I_{CM}\omega^2$$`,
        },
        {
          type: "example",
          statement: r`Esfera maciça desce rolando sem deslizar uma rampa de altura $h$. Velocidade no fim?`,
          steps: [r`$Mgh=\frac12Mv^2+\frac12\cdot\frac25MR^2\cdot\frac{v^2}{R^2}=\frac{7}{10}Mv^2$.`],
          answer: r`$v=\sqrt{\frac{10}{7}gh}$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Duas massas de $1$ kg a $0{,}5$ m de um eixo. Momento de inércia?`, r`$\sum mr^2$.`, [r`$2\cdot0{,}25$.`], r`$0{,}5$ kg·m²`),
      ex(r`Disco de $2$ kg e raio $0{,}3$ m. $I$ pelo eixo central?`, r`$\frac12MR^2$.`, [r`$0{,}5\cdot2\cdot0{,}09$.`], r`$0{,}09$ kg·m²`),
      ex(r`$I=2$ kg·m² girando a $3$ rad/s. Energia de rotação?`, r`$\frac12I\omega^2$.`, [r`$9$.`], r`$9$ J`),
      ex(r`Anel e disco de mesma massa e raio: qual tem maior $I$?`, r`Onde está a massa?`, [r`O anel tem toda a massa na borda.`], r`O anel`),
      ex(r`Barra de $3$ kg e $2$ m pela ponta.`, r`$\frac13ML^2$.`, [r`$\frac13\cdot3\cdot4$.`], r`$4$ kg·m²`),
    ],
    [
      ex(r`Barra de $1$ m e $1{,}2$ kg pelo centro.`, r`$\frac1{12}ML^2$.`, [r`$0{,}1$.`], r`$0{,}1$ kg·m²`),
      ex(r`Use eixos paralelos para achar $I$ de uma barra pela ponta a partir do centro.`, r`$d=L/2$.`, [r`$\frac1{12}ML^2+\frac14ML^2$.`], r`$\frac13ML^2$`),
      ex(r`Esfera de $5$ kg e raio $0{,}2$ m. $I$?`, r`$\frac25MR^2$.`, [r`$0{,}4\cdot5\cdot0{,}04$.`], r`$0{,}08$ kg·m²`),
      ex(r`Cilindro maciço de $2$ kg rola a $3$ m/s. Energia cinética total?`, r`$\frac12Mv^2+\frac14Mv^2$.`, [r`$\frac34\cdot2\cdot9$.`], r`$13{,}5$ J`),
      ex(r`Disco de $I=0{,}5$ kg·m² passa de $0$ a $10$ rad/s. Trabalho?`, r`$\Delta K$.`, [r`$\frac12\cdot0{,}5\cdot100$.`], r`$25$ J`),
    ],
    [
      ex(r`Corrida de anel, disco e esfera rolando a mesma rampa. Ordem de chegada?`, r`$v^2=\frac{2gh}{1+I/MR^2}$.`, [r`$I/MR^2$: esfera $0{,}4$, disco $0{,}5$, anel $1$.`], r`Esfera, disco, anel`),
      ex(r`Velocidade de um anel que rola sem deslizar de uma altura de $1{,}8$ m ($g=10$).`, r`$v=\sqrt{gh}$.`, [r`$\sqrt{18}$.`], r`$\approx4{,}24$ m/s`),
      ex(r`Disco de raio $R$: $I$ por um eixo perpendicular que passa na borda.`, r`Eixos paralelos.`, [r`$\frac12MR^2+MR^2$.`], r`$\frac32MR^2$`),
      ex(r`Cilindro maciço rolando: que fração da energia é de rotação?`, r`$\frac{\frac14Mv^2}{\frac34Mv^2}$.`, [r`$\frac13$.`], r`$1/3$`),
      ex(r`Volante (disco) de $100$ kg e raio $0{,}5$ m a $3000$ rpm. Energia armazenada?`, r`$\omega=314$ rad/s.`, [r`$I=12{,}5$; $\frac12\cdot12{,}5\cdot98\,700$.`], r`$\approx617$ kJ`),
    ],
    [
      ex(r`Deduza $I=\frac12MR^2$ para um disco.`, r`Anéis de raio $r$: $dm=\frac{M}{\pi R^2}2\pi r\,dr$.`, [r`$\int_0^Rr^2\frac{2M}{R^2}r\,dr=\frac{2M}{R^2}\frac{R^4}{4}$.`], r`$\frac12MR^2$`),
      ex(r`Deduza $I=\frac25MR^2$ para a esfera maciça.`, r`Discos: $dI=\frac12(dm)\rho^2$ com $\rho^2=R^2-z^2$.`, [r`$dm=\frac{3M}{4\pi R^3}\pi(R^2-z^2)dz$.`, r`$\int_{-R}^R\frac{3M}{8R^3}(R^2-z^2)^2dz=\frac{3M}{8R^3}\cdot\frac{16R^5}{15}$.`], r`$\frac25MR^2$`),
      ex(r`Teorema dos eixos perpendiculares: ache $I$ de um disco por um diâmetro.`, r`Para placa: $I_z=I_x+I_y$.`, [r`$\frac12MR^2=2I_x$.`], r`$\frac14MR^2$`),
      ex(r`Bola rolando sem deslizar entra num loop de raio $R$ ($r\ll R$). Altura mínima de partida?`, r`No topo, $v^2=gR$; $K=\frac7{10}Mv^2$.`, [r`$Mgh=Mg\,2R+\frac7{10}MgR$.`], r`$h=2{,}7R$`),
      ex(r`Ioiô (disco de raio $R$, fio enrolado) cai com o fio preso. Velocidade após descer $h$?`, r`$v=\omega R$ no fio.`, [r`$Mgh=\frac12Mv^2+\frac14Mv^2$.`], r`$v=\sqrt{\frac43gh}$`),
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
      title: "Torque e segunda lei",
      blocks: [
        {
          type: "formula",
          title: "Torque",
          text: r`$$\vec\tau=\vec r\times\vec F,\qquad \tau=rF\sin\phi=F\,d_\perp,\qquad \sum\tau=I\alpha$$ $d_\perp$ é o **braço de alavanca**: a distância do eixo à linha de ação da força.`,
        },
        {
          type: "formula",
          title: "Equilíbrio de corpo rígido",
          text: r`$$\sum\vec F=\vec0,\qquad \sum\vec\tau=\vec0\ \text{(em relação a qualquer ponto)}$$ Escolha o ponto onde há forças desconhecidas: elas somem da equação de torques.`,
        },
        {
          type: "formula",
          title: "Trabalho e potência na rotação",
          text: r`$$W=\int\tau\,d\theta,\qquad P=\tau\omega$$`,
        },
        {
          type: "example",
          statement: r`Polia (disco de $2$ kg, raio $0{,}1$ m) com um bloco de $1$ kg pendurado no fio enrolado ($g=10$). Aceleração do bloco?`,
          steps: [r`Bloco: $mg-T=ma$. Polia: $TR=\frac12MR^2\frac aR$, então $T=\frac M2a=a$.`, r`$10-a=a$.`],
          answer: r`$a=5$ m/s² ($T=5$ N)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Força de $20$ N perpendicular a uma chave de $0{,}3$ m. Torque?`, r`$Fd$.`, [r`$6$.`], r`$6$ N·m`),
      ex(r`Mesma força a $30°$ com a chave.`, r`$rF\sin\phi$.`, [r`$6\cdot0{,}5$.`], r`$3$ N·m`),
      ex(r`Torque de $10$ N·m num disco de $I=2$ kg·m². Aceleração angular?`, r`$\tau/I$.`, [r`$5$.`], r`$5$ rad/s²`),
      ex(r`Gangorra: $30$ kg a $2$ m do apoio. Onde sentar $40$ kg para equilibrar?`, r`Torques iguais.`, [r`$60=40d$.`], r`$1{,}5$ m do outro lado`),
      ex(r`Por que maçanetas ficam longe das dobradiças?`, r`Braço de alavanca.`, [r`Maior braço, mesmo torque com menos força.`], r`Para ter maior braço de alavanca`),
    ],
    [
      ex(r`Viga de $4$ m e $20$ kg apoiada nas pontas com $30$ kg a $1$ m da ponta A ($g=10$). Reações?`, r`Torques em A.`, [r`$R_B\cdot4=200\cdot2+300\cdot1$: $R_B=175$.`, r`$R_A=500-175$.`], r`$R_A=325$ N e $R_B=175$ N`),
      ex(r`Motor com $50$ N·m a $100$ rad/s. Potência?`, r`$\tau\omega$.`, [r`$5000$.`], r`$5$ kW`),
      ex(r`Disco de $I=0{,}5$ kg·m² a $20$ rad/s freado por $2$ N·m. Tempo até parar?`, r`$\alpha=4$.`, [r`$20/4$.`], r`$5$ s`),
      ex(r`$\vec r=2\hat i$ m e $\vec F=3\hat j$ N. Torque?`, r`$\vec r\times\vec F$.`, [r`$6\,\hat i\times\hat j$.`], r`$6\hat k$ N·m`),
      ex(r`Barra de $1$ m presa por uma ponta, solta na horizontal. Aceleração angular inicial ($g=10$)?`, r`$mg\frac L2=\frac13mL^2\alpha$.`, [r`$\alpha=\frac{3g}{2L}$.`], r`$15$ rad/s²`),
    ],
    [
      ex(r`Escada de $5$ m e $20$ kg apoiada numa parede lisa, base a $3$ m da parede. Atrito no chão para equilíbrio ($g=10$)?`, r`Torques na base.`, [r`Altura do topo $4$ m. $N_p\cdot4=200\cdot1{,}5$.`, r`Atrito = $N_p$.`], r`$75$ N`),
      ex(r`Atwood com polia de disco de $2$ kg; massas de $3$ e $5$ kg ($g=10$). Aceleração?`, r`$a=\frac{(m_2-m_1)g}{m_1+m_2+M/2}$.`, [r`$\frac{20}{9}$.`], r`$\approx2{,}22$ m/s²`),
      ex(r`Cilindro maciço rolando sem deslizar num plano de $30°$ ($g=10$). Aceleração?`, r`$a=\frac{g\sin\theta}{1+I/MR^2}$.`, [r`$\frac{5}{1{,}5}$.`], r`$\approx3{,}33$ m/s²`),
      ex(r`Mesmo cilindro: atrito mínimo $\mu$ para não deslizar.`, r`$f=\frac13mg\sin\theta$.`, [r`$\mu\ge\frac{\tan\theta}{3}$.`], r`$\mu\ge0{,}19$`),
      ex(r`Placa de $10$ kg pendurada por uma haste horizontal de $2$ m (massa desprezível) presa na parede por pino e sustentada por um cabo a $30°$ na ponta. Tração no cabo ($g=10$, placa na ponta)?`, r`Torques no pino.`, [r`$T\sin30°\cdot2=100\cdot2$.`], r`$200$ N`),
    ],
    [
      ex(r`Bola de boliche lançada deslizando a $v_0$ sem girar, com atrito $\mu$. Velocidade quando passa a rolar sem deslizar?`, r`Atrito freia e acelera a rotação: $v=v_0-\mu gt$, $\omega R=\frac52\mu gt$.`, [r`Rola quando $v=\omega R$: $v_0-\mu gt=\frac52\mu gt$.`], r`$v=\frac57v_0$`),
      ex(r`Em que altura se deve dar uma tacada horizontal numa bola de bilhar para ela rolar sem deslizar desde o início?`, r`$F=Ma$ e $F(h-R)=\frac25MR^2\frac aR$.`, [r`$h-R=\frac25R$.`], r`$h=\frac75R$ acima da mesa`),
      ex(r`Carretel puxado pelo fio horizontal saindo por baixo do eixo interno (raio $r$), raio externo $R$, rolando sem deslizar. Para que lado anda?`, r`Torque em relação ao ponto de contato.`, [r`A força passa a $R-r$ acima do contato, girando o carretel no sentido de avançar.`], r`Para o lado em que é puxado`),
      ex(r`Barra de $L$ em pé, apoiada sem atrito, cai. Velocidade da ponta de cima ao chegar ao chão se a base fosse presa por pino?`, r`$mg\frac L2=\frac12\cdot\frac13mL^2\omega^2$.`, [r`$\omega=\sqrt{3g/L}$; $v=\omega L$.`], r`$v=\sqrt{3gL}$`),
      ex(r`Caixa alta ($h$ de altura, base $b$) num caminhão que freia. Que desaceleração a tomba (sem deslizar)?`, r`Torque em torno da aresta da frente.`, [r`$ma\frac h2=mg\frac b2$.`], r`$a=g\,b/h$`),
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
      id: "momento-angular",
      title: "Momento angular e conservação",
      blocks: [
        {
          type: "formula",
          title: "Definições",
          text: r`$$\vec L=\vec r\times\vec p,\qquad L=I\omega\ \text{(corpo rígido, eixo fixo)},\qquad \sum\vec\tau_{ext}=\frac{d\vec L}{dt}$$`,
        },
        {
          type: "text",
          text: r`Sem torque externo, $\vec L$ se conserva: $I_1\omega_1=I_2\omega_2$. A patinadora fecha os braços, $I$ cai e $\omega$ sobe. A energia cinética **aumenta**: o trabalho vem dos músculos.`,
        },
        {
          type: "text",
          text: r`**Precessão:** num pião inclinado, o peso faz torque perpendicular a $\vec L$; em vez de cair, o eixo gira lentamente com $\Omega=\frac{Mgr}{I\omega}$.`,
        },
        {
          type: "example",
          statement: r`Plataforma ($I=200$ kg·m²) gira a $1$ rad/s com uma pessoa de $50$ kg na borda ($R=2$ m). Ela anda até o centro. Nova velocidade angular?`,
          steps: [r`$I_i=200+50\cdot4=400$; $I_f=200$.`, r`$400\cdot1=200\,\omega$.`],
          answer: r`$2$ rad/s`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Disco de $I=3$ kg·m² a $4$ rad/s. Momento angular?`, r`$I\omega$.`, [r`$12$.`], r`$12$ kg·m²/s`),
      ex(r`Partícula de $2$ kg a $3$ m/s passando a $4$ m (distância perpendicular) de um ponto. $L$?`, r`$mvd$.`, [r`$2\cdot3\cdot4$.`], r`$24$ kg·m²/s`),
      ex(r`Patinadora reduz $I$ pela metade. O que acontece com $\omega$?`, r`$L$ constante.`, [r`Dobra.`], r`Dobra`),
      ex(r`O momento angular se conserva quando...`, r`Torque externo.`, [r`O torque externo resultante é zero.`], r`O torque externo é nulo`),
      ex(r`Unidade de momento angular.`, r`kg·m²/s.`, [r`Igual a J·s.`], r`kg·m²/s`),
    ],
    [
      ex(r`Patinadora com $I=4$ kg·m² a $2$ rev/s fecha os braços para $I=1{,}6$. Nova rotação?`, r`$I_1\omega_1=I_2\omega_2$.`, [r`$\frac{4\cdot2}{1{,}6}$.`], r`$5$ rev/s`),
      ex(r`Razão entre energias final e inicial no exercício anterior.`, r`$K=\frac{L^2}{2I}$.`, [r`$\frac{4}{1{,}6}$.`], r`$2{,}5$ vezes maior`),
      ex(r`Disco de $I=2$ a $10$ rad/s cai sobre outro igual parado; giram juntos. $\omega$ final?`, r`$20=4\omega$.`, [r`$5$.`], r`$5$ rad/s`),
      ex(r`Torque de $4$ N·m por $3$ s. Variação de $L$?`, r`$\Delta L=\tau\Delta t$.`, [r`$12$.`], r`$12$ kg·m²/s`),
      ex(r`Planeta em órbita elíptica é mais rápido perto ou longe do Sol?`, r`$L=mvr$ constante.`, [r`$r$ menor, $v$ maior.`], r`Mais rápido perto (2ª lei de Kepler)`),
    ],
    [
      ex(r`Bala de $10$ g a $300$ m/s se aloja na ponta de uma barra de $1$ m e $3$ kg presa pelo centro, perpendicular. $\omega$ final?`, r`$L=mvr$ antes.`, [r`$L=0{,}01\cdot300\cdot0{,}5=1{,}5$.`, r`$I=\frac1{12}\cdot3+0{,}01\cdot0{,}25=0{,}2525$.`], r`$\approx5{,}94$ rad/s`),
      ex(r`Pessoa de $60$ kg corre a $3$ m/s tangente e pula na borda de um carrossel parado ($I=500$, $R=2$ m). $\omega$?`, r`$mvR=(I+mR^2)\omega$.`, [r`$360=740\omega$.`], r`$\approx0{,}49$ rad/s`),
      ex(r`Estrela de raio $7\times10^5$ km e período de $30$ dias colapsa em estrela de nêutrons de $10$ km. Novo período?`, r`$I\propto R^2$.`, [r`$T_2=T_1\left(\frac{R_2}{R_1}\right)^2=30\cdot86\,400\cdot(1{,}43\times10^{-5})^2$.`], r`$\approx5{,}3\times10^{-4}$ s (quase $2000$ voltas por segundo)`),
      ex(r`Pião de $0{,}5$ kg, CM a $4$ cm da ponta, $I=5\times10^{-4}$ kg·m², a $100$ rad/s ($g=10$). Taxa de precessão?`, r`$\Omega=\frac{Mgr}{I\omega}$.`, [r`$\frac{0{,}2}{0{,}05}$.`], r`$4$ rad/s`),
      ex(r`$\vec r=\hat i+2\hat j$ m e $\vec p=3\hat i$ kg·m/s. $\vec L$?`, r`$\vec r\times\vec p$.`, [r`$2\hat j\times3\hat i=-6\hat k$.`], r`$-6\hat k$ kg·m²/s`),
    ],
    [
      ex(r`Barra de $M$ e $L$ em repouso numa mesa lisa recebe, na ponta, um impulso perpendicular $J$. Velocidade do CM e $\omega$?`, r`$J=Mv$; $J\frac L2=\frac1{12}ML^2\omega$.`, [r`$v=J/M$; $\omega=\frac{6J}{ML}$.`], r`$v=J/M$ e $\omega=6J/(ML)$`),
      ex(r`No caso anterior, que ponto da barra fica momentaneamente parado logo após o impulso?`, r`$v-\omega x=0$.`, [r`$x=\frac{v}{\omega}=\frac{L}{6}$ do centro, do lado oposto.`], r`A $L/6$ do centro, longe da ponta atingida (centro de percussão)`),
      ex(r`Massa $m$ gira numa mesa lisa presa a um fio que passa por um furo; puxando o fio, o raio cai de $r_1$ a $r_2$. Razão das velocidades e trabalho feito?`, r`$L$ conserva: $v_2=v_1\frac{r_1}{r_2}$.`, [r`$W=\Delta K=\frac12mv_1^2\left(\frac{r_1^2}{r_2^2}-1\right)$.`], r`$v_2/v_1=r_1/r_2$ e $W=\frac12mv_1^2(r_1^2/r_2^2-1)$`),
      ex(r`Por que um helicóptero precisa de rotor de cauda?`, r`Conservação de $L$.`, [r`Ao girar o rotor principal, o corpo tende a girar no sentido oposto; o rotor de cauda faz um torque que compensa.`], r`Para anular o torque de reação do rotor principal`),
      ex(r`Mostre que $\frac{d\vec L}{dt}=\vec\tau$ para uma partícula.`, r`Derive $\vec r\times\vec p$.`, [r`$\dot{\vec r}\times\vec p+\vec r\times\dot{\vec p}=\vec v\times m\vec v+\vec r\times\vec F$.`], r`O primeiro termo é zero; sobra $\vec r\times\vec F=\vec\tau$`),
    ],
  ],
  moreTopics: [],
};
