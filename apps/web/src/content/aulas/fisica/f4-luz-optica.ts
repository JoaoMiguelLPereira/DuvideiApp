import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f4IntroOndasEM: Lesson = {
  slug: "introducao-a-ondas-eletromagneticas",
  title: "Introdução a Ondas Eletromagnéticas",
  summary: "Equações de Maxwell, ondas eletromagnéticas no vácuo, velocidade da luz e espectro eletromagnético.",
  goals: [
    "Reconhecer as equações de Maxwell",
    "Relacionar os campos E e B numa onda plana",
    "Situar as faixas do espectro eletromagnético",
  ],
  sections: [
    {
      id: "maxwell",
      title: "Maxwell e a luz",
      blocks: [
        {
          type: "formula",
          title: "Equações de Maxwell (forma integral)",
          text: r`$$\oint\vec E\cdot d\vec A=\frac{Q}{\varepsilon_0},\quad \oint\vec B\cdot d\vec A=0,\quad \oint\vec E\cdot d\vec l=-\frac{d\Phi_B}{dt},\quad \oint\vec B\cdot d\vec l=\mu_0i+\mu_0\varepsilon_0\frac{d\Phi_E}{dt}$$`,
        },
        {
          type: "formula",
          title: "Onda eletromagnética plana",
          text: r`$$E=E_m\sin(kx-\omega t),\quad B=B_m\sin(kx-\omega t),\quad \frac{E}{B}=c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}\approx3\times10^8\ \text{m/s}$$ $\vec E$ e $\vec B$ são perpendiculares entre si e à direção de propagação ($\vec E\times\vec B$).`,
        },
        {
          type: "list",
          items: [
            r`Espectro, de maior para menor $\lambda$: rádio, micro-ondas, infravermelho, **visível** ($400$ a $700$ nm), ultravioleta, raios X, raios gama.`,
            r`Todas viajam a $c$ no vácuo; o que muda é a frequência ($c=\lambda f$).`,
          ],
        },
        {
          type: "example",
          statement: r`Luz verde de $550$ nm. Frequência? Se $E_m=300$ V/m, quanto vale $B_m$?`,
          steps: [r`$f=\frac{3\times10^8}{5{,}5\times10^{-7}}=5{,}45\times10^{14}$ Hz.`, r`$B_m=\frac{300}{3\times10^8}$.`],
          answer: r`$f\approx5{,}5\times10^{14}$ Hz e $B_m=10^{-6}$ T`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Frequência de uma rádio FM com $\lambda=3$ m.`, r`$c/\lambda$.`, [r`$10^8$.`], r`$100$ MHz`),
      ex(r`Comprimento de onda de um micro-ondas de $2{,}45$ GHz.`, r`$c/f$.`, [r`$\frac{3\times10^8}{2{,}45\times10^9}$.`], r`$\approx12$ cm`),
      ex(r`Ondas eletromagnéticas precisam de meio?`, r`Luz do Sol.`, [r`Não.`], r`Não`),
      ex(r`$E_m=600$ V/m. Quanto vale $B_m$?`, r`$E/c$.`, [r`$2\times10^{-6}$.`], r`$2\,\mu$T`),
      ex(r`Qual tem maior frequência: ultravioleta ou infravermelho?`, r`Ordem do espectro.`, [r`Ultravioleta.`], r`Ultravioleta`),
    ],
    [
      ex(r`Calcule $c$ a partir de $\mu_0$ e $\varepsilon_0$.`, r`$1/\sqrt{\mu_0\varepsilon_0}$.`, [r`$\frac{1}{\sqrt{4\pi\times10^{-7}\cdot8{,}85\times10^{-12}}}$.`], r`$\approx3{,}0\times10^8$ m/s`),
      ex(r`Onda com $\vec E$ em $\hat j$ propagando em $+\hat i$. Direção de $\vec B$?`, r`$\vec E\times\vec B$ aponta para a propagação.`, [r`$\hat j\times\hat k=\hat i$.`], r`$\hat k$`),
      ex(r`Tempo para a luz do Sol chegar à Terra ($1{,}5\times10^{11}$ m).`, r`$d/c$.`, [r`$500$ s.`], r`$\approx8{,}3$ min`),
      ex(r`Escreva $E(x,t)$ para $E_m=10$ V/m e $\lambda=1$ m.`, r`$k=2\pi$, $\omega=2\pi c$.`, [r`$\omega=6\pi\times10^8$.`], r`$E=10\sin(2\pi x-6\pi\times10^8t)$ V/m`),
      ex(r`Por que o campo magnético de uma onda de luz quase não aparece nos efeitos do dia a dia?`, r`$B=E/c$.`, [r`$B$ é $c$ vezes menor e a força magnética sobre cargas lentas ($qvB$) é muito menor que $qE$.`], r`Para cargas lentas, $qvB\ll qE$`),
    ],
    [
      ex(r`Mostre que $E=E_m\sin(kx-\omega t)$ satisfaz a equação de onda com $v=\omega/k$.`, r`Derive duas vezes em $x$ e $t$.`, [r`$\partial_t^2E=-\omega^2E$; $\partial_x^2E=-k^2E$.`], r`$\partial_t^2E=\frac{\omega^2}{k^2}\partial_x^2E$`),
      ex(r`Velocidade da luz num meio com $\varepsilon=4\varepsilon_0$ e $\mu=\mu_0$.`, r`$\frac{1}{\sqrt{\mu\varepsilon}}$.`, [r`$\frac c2$.`], r`$1{,}5\times10^8$ m/s`),
      ex(r`Uma antena de rádio de meia onda para $100$ MHz tem que tamanho?`, r`$\lambda/2$.`, [r`$\lambda=3$ m.`], r`$1{,}5$ m`),
      ex(r`Lei de Gauss magnética: o que significa $\oint\vec B\cdot d\vec A=0$?`, r`Monopolos.`, [r`Não há "cargas magnéticas" isoladas: linhas de $\vec B$ são fechadas.`], r`Não existem monopolos magnéticos`),
      ex(r`Raios X de $0{,}1$ nm: frequência?`, r`$c/\lambda$.`, [r`$3\times10^{18}$.`], r`$3\times10^{18}$ Hz`),
    ],
    [
      ex(r`Mostre, a partir de Faraday aplicado a uma onda plana, que $E=cB$.`, r`Retângulo no plano $xy$: $\frac{\partial E}{\partial x}=-\frac{\partial B}{\partial t}$.`, [r`$kE_m=\omega B_m$.`], r`$E_m/B_m=\omega/k=c$`),
      ex(r`Onde Maxwell "previu" a luz: o que vem da combinação de Faraday e Ampère-Maxwell?`, r`Duas equações acopladas.`, [r`Uma variação de $B$ gera $E$ e vice-versa: resulta uma equação de onda com velocidade $1/\sqrt{\mu_0\varepsilon_0}$, igual à da luz medida.`], r`Ondas que se autossustentam com $v=1/\sqrt{\mu_0\varepsilon_0}=c$`),
      ex(r`Carga oscilando a $f$ irradia. Por que cargas em movimento uniforme não irradiam?`, r`Aceleração.`, [r`Só cargas aceleradas produzem campos de radiação (que caem com $1/r$).`], r`Radiação exige aceleração`),
      ex(r`O celular usa $1{,}8$ GHz. Ordem de grandeza do tamanho de sua antena interna?`, r`Fração de $\lambda$.`, [r`$\lambda=16{,}7$ cm; antenas de $\lambda/4$: $\sim4$ cm.`], r`Alguns centímetros`),
      ex(r`Uma onda de rádio e um raio gama no vácuo: qual chega primeiro de uma estrela distante?`, r`Mesma velocidade no vácuo.`, [r`Ambas a $c$.`], r`Chegam juntas`),
    ],
  ],
  moreTopics: [],
};

export const f4EnergiaPoynting: Lesson = {
  slug: "energia-da-luz-e-vetor-de-poynting",
  title: "Energia da Luz e Vetor de Poynting",
  summary: "Densidade de energia eletromagnética, vetor de Poynting, intensidade e valores médios.",
  goals: [
    "Calcular a densidade de energia de uma onda",
    "Usar o vetor de Poynting e a intensidade",
    "Relacionar intensidade com a amplitude do campo",
  ],
  sections: [
    {
      id: "poynting",
      title: "Energia e intensidade",
      blocks: [
        {
          type: "formula",
          title: "Vetor de Poynting e intensidade",
          text: r`$$\vec S=\frac{1}{\mu_0}\vec E\times\vec B,\qquad I=\bar S=\frac{E_m^2}{2\mu_0c}=\frac{E_{ef}^2}{\mu_0c}$$ $\vec S$ aponta na direção de propagação; sua média é a intensidade (W/m²).`,
        },
        {
          type: "formula",
          title: "Densidade de energia",
          text: r`$$u=\frac12\varepsilon_0E^2+\frac{B^2}{2\mu_0},\qquad I=\bar u\,c$$ Numa onda, as energias elétrica e magnética são iguais.`,
        },
        {
          type: "example",
          statement: r`Luz do Sol na Terra: $1360$ W/m². Amplitude do campo elétrico?`,
          steps: [r`$E_m=\sqrt{2\mu_0cI}=\sqrt{2\cdot4\pi\times10^{-7}\cdot3\times10^8\cdot1360}$.`],
          answer: r`$E_m\approx1{,}0$ kV/m`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Lâmpada de $100$ W irradiando em todas as direções. Intensidade a $2$ m?`, r`$\frac{P}{4\pi r^2}$.`, [r`$\frac{100}{50{,}3}$.`], r`$\approx2$ W/m²`),
      ex(r`Se a amplitude do campo elétrico dobra, a intensidade...`, r`$E^2$.`, [r`$\times4$.`], r`Quadruplica`),
      ex(r`Distância dobra (fonte pontual): intensidade?`, r`$1/r^2$.`, [r`$\frac14$.`], r`Cai para $1/4$`),
      ex(r`Unidade de intensidade.`, r`Potência por área.`, [r`W/m².`], r`W/m²`),
      ex(r`Direção do vetor de Poynting.`, r`$\vec E\times\vec B$.`, [r`Propagação.`], r`A direção de propagação`),
    ],
    [
      ex(r`Intensidade de uma onda com $E_m=100$ V/m.`, r`$\frac{E_m^2}{2\mu_0c}$.`, [r`$\frac{10^4}{2\cdot377}$.`], r`$\approx13{,}3$ W/m²`),
      ex(r`Laser de $1$ mW num ponto de $1$ mm². Intensidade?`, r`$P/A$.`, [r`$\frac{10^{-3}}{10^{-6}}$.`], r`$1000$ W/m²`),
      ex(r`Densidade média de energia da luz solar ($1360$ W/m²).`, r`$I/c$.`, [r`$\frac{1360}{3\times10^8}$.`], r`$\approx4{,}5\times10^{-6}$ J/m³`),
      ex(r`Potência total do Sol (Terra a $1{,}5\times10^{11}$ m, $1360$ W/m²).`, r`$I4\pi r^2$.`, [r`$1360\cdot2{,}83\times10^{23}$.`], r`$\approx3{,}8\times10^{26}$ W`),
      ex(r`$B_m$ de uma onda de $1$ kW/m².`, r`$E_m=\sqrt{2\mu_0cI}$, depois $/c$.`, [r`$E_m=868$ V/m; $B_m=2{,}9\times10^{-6}$ T.`], r`$\approx2{,}9\,\mu$T`),
    ],
    [
      ex(r`Painel solar de $2$ m² com $20\%$ de eficiência a $1000$ W/m². Energia em $5$ h?`, r`$\eta IAt$.`, [r`$0{,}2\cdot1000\cdot2=400$ W; $\cdot5$ h.`], r`$2$ kWh`),
      ex(r`Mostre que as densidades de energia elétrica e magnética são iguais numa onda.`, r`$B=E/c$ e $c^2=\frac1{\mu_0\varepsilon_0}$.`, [r`$\frac{B^2}{2\mu_0}=\frac{E^2}{2\mu_0c^2}=\frac{\varepsilon_0E^2}{2}$.`], r`São iguais`),
      ex(r`Estação de rádio de $50$ kW (isotrópica). Campo $E_m$ a $10$ km.`, r`$I$ e depois $E_m$.`, [r`$I=\frac{5\times10^4}{1{,}26\times10^9}=4\times10^{-5}$ W/m².`, r`$E_m=\sqrt{2\cdot377\cdot4\times10^{-5}}$.`], r`$\approx0{,}17$ V/m`),
      ex(r`Fio resistivo com corrente: mostre que o vetor de Poynting na superfície aponta para dentro e dá a potência dissipada.`, r`$E=\frac{V}{L}$ ao longo, $B=\frac{\mu_0i}{2\pi a}$.`, [r`$S=\frac{EB}{\mu_0}=\frac{Vi}{2\pi aL}$; vezes a área lateral $2\pi aL$.`], r`Potência que entra $=Vi=Ri^2$`),
      ex(r`Pulso de laser de $1$ J em $10$ ns focado em $10^{-8}$ m². Intensidade?`, r`$\frac{E}{tA}$.`, [r`$\frac{1}{10^{-8}\cdot10^{-8}}$.`], r`$10^{16}$ W/m²`),
    ],
    [
      ex(r`Campo elétrico do pulso anterior.`, r`$E_m=\sqrt{2\mu_0cI}$.`, [r`$\sqrt{754\cdot10^{16}}$.`], r`$\approx2{,}7\times10^9$ V/m (comparável ao campo no átomo)`),
      ex(r`Por que a intensidade de uma onda cilíndrica (de uma fonte linear) cai como $1/r$?`, r`Área de um cilindro.`, [r`A potência se espalha numa área $2\pi rL$.`], r`Energia espalhada numa superfície $\propto r$`),
      ex(r`Teorema de Poynting: o que expressa $-\frac{\partial u}{\partial t}=\nabla\cdot\vec S+\vec J\cdot\vec E$?`, r`Balanço de energia.`, [r`A energia do campo que some de uma região sai pelo fluxo $\vec S$ ou é entregue às cargas ($\vec J\cdot\vec E$).`], r`Conservação local da energia eletromagnética`),
      ex(r`Quantos fótons por segundo emite um laser de $1$ mW em $633$ nm?`, r`$\frac{P}{hc/\lambda}$.`, [r`$E_f=\frac{6{,}63\times10^{-34}\cdot3\times10^8}{6{,}33\times10^{-7}}=3{,}14\times10^{-19}$ J.`], r`$\approx3{,}2\times10^{15}$`),
      ex(r`Energia eletromagnética numa caixa de $1$ m³ iluminada por luz de $1000$ W/m² (onda plana atravessando).`, r`$u=I/c$.`, [r`$\frac{1000}{3\times10^8}$.`], r`$\approx3{,}3\,\mu$J`),
    ],
  ],
  moreTopics: [],
};

export const f4MomentoPressao: Lesson = {
  slug: "momento-linear-pressao-e-forca-da-luz",
  title: "Momento Linear, Pressão e Força da Luz",
  summary: "Momento transportado pela luz, pressão de radiação em superfícies absorvedoras e refletoras, velas solares.",
  goals: [
    "Relacionar energia e momento da luz",
    "Calcular a pressão de radiação",
    "Aplicar a velas solares e pinças ópticas",
  ],
  sections: [
    {
      id: "pressao",
      title: "Pressão de radiação",
      blocks: [
        {
          type: "formula",
          title: "Momento e pressão",
          text: r`$$p=\frac Uc,\qquad P_{rad}=\frac Ic\ \text{(absorve tudo)},\qquad P_{rad}=\frac{2I}{c}\ \text{(reflete tudo, incidência normal)}$$ Força numa área: $F=P_{rad}A$.`,
        },
        {
          type: "text",
          text: r`A pressão da luz é minúscula no dia a dia, mas importa no espaço (velas solares, caudas de cometas) e no micromundo (pinças ópticas que seguram células e bactérias).`,
        },
        {
          type: "example",
          statement: r`Vela solar refletora de $100\times100$ m perto da Terra ($1360$ W/m²). Força?`,
          steps: [r`$P=\frac{2\cdot1360}{3\times10^8}=9{,}07\times10^{-6}$ Pa.`, r`$F=9{,}07\times10^{-6}\cdot10^4$.`],
          answer: r`$\approx0{,}09$ N`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Pressão da luz solar ($1360$ W/m²) numa superfície que absorve tudo.`, r`$I/c$.`, [r`$\frac{1360}{3\times10^8}$.`], r`$\approx4{,}5\,\mu$Pa`),
      ex(r`E numa superfície que reflete tudo.`, r`Dobro.`, [r`$9\,\mu$Pa.`], r`$\approx9{,}1\,\mu$Pa`),
      ex(r`Momento de um pulso de $3$ J de luz.`, r`$U/c$.`, [r`$10^{-8}$.`], r`$10^{-8}$ kg·m/s`),
      ex(r`Por que a superfície refletora sofre o dobro da pressão?`, r`Momento inverte.`, [r`A luz chega com $p$ e volta com $-p$: $\Delta p=2p$.`], r`O momento da luz se inverte`),
      ex(r`Laser de $1$ W absorvido totalmente. Força?`, r`$P/c$.`, [r`$\frac{1}{3\times10^8}$.`], r`$\approx3{,}3\times10^{-9}$ N`),
    ],
    [
      ex(r`Vela de $10^4$ m² e $100$ kg, refletora, a $1360$ W/m². Aceleração?`, r`$F/m$.`, [r`$F=0{,}0907$ N.`], r`$\approx9\times10^{-4}$ m/s²`),
      ex(r`Velocidade ganha pela vela anterior em um dia (aceleração constante).`, r`$at$.`, [r`$9\times10^{-4}\cdot86\,400$.`], r`$\approx78$ m/s`),
      ex(r`Luz incide a $60°$ da normal numa superfície refletora. Pressão normal?`, r`Componente normal e área projetada: $\cos^2\theta$.`, [r`$\frac{2I}{c}\cos^260°$.`], r`$\frac{I}{2c}$`),
      ex(r`Força da luz solar sobre a Terra (absorvendo tudo, $R=6{,}4\times10^6$ m).`, r`Área $\pi R^2$.`, [r`$4{,}5\times10^{-6}\cdot1{,}29\times10^{14}$.`], r`$\approx5{,}8\times10^8$ N (desprezível diante da gravidade)`),
      ex(r`Por que as caudas dos cometas apontam para longe do Sol?`, r`Pressão de radiação e vento solar.`, [r`A luz e o vento solar empurram poeira e gás para fora.`], r`A radiação e o vento solar empurram o material para longe do Sol`),
    ],
    [
      ex(r`Partícula de poeira esférica e absorvedora de densidade $2000$ kg/m³ perto do Sol. Que raio faz a pressão de radiação igualar a gravidade? ($L_\odot=3{,}8\times10^{26}$ W, $M_\odot=2\times10^{30}$ kg)`, r`As duas caem com $1/r^2$: $\frac{L}{4\pi r^2c}\pi a^2=\frac{GMm}{r^2}$.`, [r`$\frac{La^2}{4c}=GM\frac43\pi a^3\rho$: $a=\frac{3L}{16\pi cGM\rho}$.`, r`$a=\frac{3\cdot3{,}8\times10^{26}}{16\pi\cdot3\times10^8\cdot6{,}67\times10^{-11}\cdot2\times10^{30}\cdot2000}$.`], r`$a\approx0{,}3\,\mu$m (menores são expulsas)`),
      ex(r`Laser de $10$ mW num espelho de $1$ mg pendurado. Aceleração?`, r`$F=2P/c$.`, [r`$F=6{,}7\times10^{-11}$ N; $/10^{-6}$ kg.`], r`$\approx6{,}7\times10^{-5}$ m/s²`),
      ex(r`Pressão de radiação dentro de uma estrela onde $u=10^{12}$ J/m³ (radiação isotrópica: $P=u/3$).`, r`$u/3$.`, [r`$3{,}3\times10^{11}$.`], r`$\approx3{,}3\times10^{11}$ Pa`),
      ex(r`Mostre que, para uma superfície que absorve uma fração $a$ e reflete $1-a$, $P=\frac Ic(2-a)$.`, r`Some as contribuições.`, [r`$a\frac Ic+(1-a)\frac{2I}c$.`], r`$P=\frac Ic(2-a)$`),
      ex(r`Pinça óptica: laser de $100$ mW atua numa célula. Força máxima de ordem?`, r`$P/c$.`, [r`$\frac{0{,}1}{3\times10^8}$.`], r`$\sim3\times10^{-10}$ N ($0{,}3$ nN)`),
    ],
    [
      ex(r`Lanterna de $1$ W apontada para trás num astronauta de $100$ kg. Velocidade após uma hora?`, r`Foguete de fótons: $F=P/c$.`, [r`$a=\frac{3{,}3\times10^{-9}}{100}$; $v=at$.`], r`$\approx1{,}2\times10^{-7}$ m/s`),
      ex(r`Por que o momento da luz é $U/c$? Use $E^2=(pc)^2+(mc^2)^2$.`, r`Massa zero.`, [r`Com $m=0$, $E=pc$.`], r`$p=E/c$ para partículas sem massa`),
      ex(r`O radiômetro de Crookes gira com o lado escuro afastando-se da luz. Isso contradiz a pressão de radiação (que empurraria mais o lado claro)?`, r`Efeitos térmicos no gás residual.`, [r`O giro observado vem do aquecimento do gás perto do lado escuro, muito maior que a pressão de radiação.`], r`Não; o efeito dominante é térmico, não a pressão da luz`),
      ex(r`Força sobre uma vela solar refletora inclinada de $\theta$ em relação ao Sol: componente ao longo da linha Sol-vela.`, r`$F=\frac{2IA}{c}\cos^2\theta$ normal à vela.`, [r`Componente radial: $\frac{2IA}c\cos^3\theta$.`], r`$\frac{2IA}{c}\cos^3\theta$`),
      ex(r`Intensidade necessária para levitar uma placa refletora de $1$ g e $1$ cm² ($g=10$).`, r`$\frac{2I}cA=mg$.`, [r`$I=\frac{10^{-2}\cdot3\times10^8}{2\cdot10^{-4}}$.`], r`$1{,}5\times10^{10}$ W/m²`),
    ],
  ],
  moreTopics: [],
};

export const f4Polarizacao: Lesson = {
  slug: "polarizacao-da-luz",
  title: "Polarização da Luz",
  summary: "Luz polarizada, polarizadores, lei de Malus, polarização por reflexão (Brewster) e aplicações.",
  goals: [
    "Distinguir luz polarizada e não polarizada",
    "Aplicar a lei de Malus",
    "Calcular o ângulo de Brewster",
  ],
  sections: [
    {
      id: "polarizacao",
      title: "Polarização",
      blocks: [
        {
          type: "text",
          text: r`A direção de polarização é a direção do campo $\vec E$. A luz do Sol e das lâmpadas comuns é **não polarizada**: $\vec E$ muda de direção ao acaso. Um polarizador deixa passar só a componente paralela ao seu eixo.`,
        },
        {
          type: "formula",
          title: "Lei de Malus",
          text: r`$$I=I_0\cos^2\theta$$ Para luz não polarizada, o primeiro polarizador deixa passar $I_0/2$.`,
        },
        {
          type: "formula",
          title: "Ângulo de Brewster",
          text: r`$$\tan\theta_B=\frac{n_2}{n_1}$$ Nesse ângulo, a luz refletida sai totalmente polarizada paralela à superfície, e os raios refletido e refratado ficam a $90°$.`,
        },
        {
          type: "example",
          statement: r`Luz não polarizada de $100$ W/m² passa por dois polarizadores a $60°$. Intensidade final?`,
          steps: [r`Primeiro: $50$ W/m².`, r`Segundo: $50\cos^260°=50\cdot0{,}25$.`],
          answer: r`$12{,}5$ W/m²`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Luz não polarizada de $80$ W/m² num polarizador. Intensidade?`, r`Metade.`, [r`$40$.`], r`$40$ W/m²`),
      ex(r`Luz polarizada atravessa um polarizador a $90°$. Intensidade?`, r`$\cos90°$.`, [r`Zero.`], r`Zero`),
      ex(r`Luz polarizada a $0°$ do eixo.`, r`$\cos0°$.`, [r`Total.`], r`Passa toda`),
      ex(r`O que define a direção de polarização?`, r`Qual campo?`, [r`O campo elétrico.`], r`A direção de $\vec E$`),
      ex(r`Ondas sonoras no ar podem ser polarizadas?`, r`Longitudinais.`, [r`Não: só ondas transversais.`], r`Não`),
    ],
    [
      ex(r`Polarizada de $40$ W/m² a $30°$ do eixo.`, r`$\cos^230°=0{,}75$.`, [r`$30$.`], r`$30$ W/m²`),
      ex(r`Ângulo de Brewster ar-vidro ($n=1{,}5$).`, r`$\arctan1{,}5$.`, [r`$56{,}3°$.`], r`$\approx56{,}3°$`),
      ex(r`Ângulo de Brewster ar-água ($n=1{,}33$).`, r`$\arctan1{,}33$.`, [r`$53{,}1°$.`], r`$\approx53°$`),
      ex(r`Que ângulo entre dois polarizadores reduz luz não polarizada a $\frac18$?`, r`$\frac12\cos^2\theta=\frac18$.`, [r`$\cos^2\theta=\frac14$.`], r`$60°$`),
      ex(r`Por que óculos polarizados reduzem o reflexo do asfalto e da água?`, r`Polarização por reflexão.`, [r`O reflexo é parcialmente polarizado na horizontal; as lentes barram essa direção.`], r`Bloqueiam a luz refletida, polarizada na horizontal`),
    ],
    [
      ex(r`Dois polarizadores cruzados ($90°$) com um terceiro a $45°$ entre eles. Luz não polarizada $I_0$. Intensidade final?`, r`Três etapas.`, [r`$\frac{I_0}2\cdot\frac12\cdot\frac12$.`], r`$I_0/8$`),
      ex(r`Mesmo caso com o do meio a $30°$ do primeiro.`, r`$\cos^230°\cos^260°$.`, [r`$\frac12\cdot0{,}75\cdot0{,}25$.`], r`$\approx0{,}094I_0$`),
      ex(r`Mistura de luz polarizada ($I_p$) e não polarizada ($I_n$) num polarizador girando: máxima $5$ e mínima $1$ W/m². Ache $I_p$ e $I_n$.`, r`$I_{max}=I_p+\frac{I_n}{2}$; $I_{min}=\frac{I_n}2$.`, [r`$I_n=2$; $I_p=4$.`], r`$I_p=4$ e $I_n=2$ W/m²`),
      ex(r`No ângulo de Brewster ar-vidro ($n=1{,}5$), qual o ângulo de refração?`, r`Soma $90°$.`, [r`$90-56{,}3$.`], r`$\approx33{,}7°$`),
      ex(r`Por que o céu é parcialmente polarizado, mais a $90°$ do Sol?`, r`Espalhamento por moléculas.`, [r`O espalhamento faz as cargas oscilarem perpendicular ao feixe; olhando a $90°$, só se vê uma direção de oscilação.`], r`O espalhamento a $90°$ seleciona uma única polarização`),
    ],
    [
      ex(r`$N$ polarizadores igualmente espaçados giram a polarização em $90°$. Intensidade transmitida (luz polarizada no início) para $N$ grande?`, r`$\left[\cos^2\frac{\pi}{2N}\right]^N$.`, [r`$\cos^2x\approx1-x^2$; $(1-\frac{\pi^2}{4N^2})^N\to1$.`], r`Tende a $100\%$`),
      ex(r`Calcule para $N=10$.`, r`$\cos^2(9°)$.`, [r`$\cos^29°=0{,}9755$; $0{,}9755^{10}$.`], r`$\approx78\%$`),
      ex(r`Lâmina de quarto de onda: o que faz com luz linear a $45°$ dos eixos?`, r`Defasagem de $\pi/2$ entre as componentes.`, [r`As duas componentes iguais ficam defasadas de $90°$.`], r`Transforma em luz circularmente polarizada`),
      ex(r`Telas de LCD: como usam polarização?`, r`Cristal líquido gira a polarização.`, [r`Entre dois polarizadores cruzados, o cristal gira a luz e ela passa; com tensão, ele para de girar e o pixel escurece.`], r`O cristal líquido controla a rotação da polarização entre polarizadores`),
      ex(r`Birrefringência: por que um cristal de calcita mostra imagem dupla?`, r`Dois índices.`, [r`Cada polarização tem um índice diferente e refrata com ângulo diferente.`], r`As duas polarizações refratam com índices diferentes`),
    ],
  ],
  moreTopics: [],
};

export const f4RefracaoReflexao: Lesson = {
  slug: "refracao-e-reflexao",
  title: "Refração e Reflexão",
  summary: "Leis da reflexão e da refração, índice de refração, reflexão interna total e dispersão.",
  goals: [
    "Aplicar as leis da reflexão e de Snell",
    "Calcular o ângulo crítico",
    "Explicar a dispersão e o arco-íris",
  ],
  sections: [
    {
      id: "snell",
      title: "Leis da reflexão e da refração",
      blocks: [
        {
          type: "formula",
          title: "Reflexão e Snell",
          text: r`$$\theta_r=\theta_i,\qquad n_1\sin\theta_1=n_2\sin\theta_2,\qquad n=\frac cv$$ Ar $\approx1$, água $1{,}33$, vidro $\approx1{,}5$, diamante $2{,}42$.`,
        },
        {
          type: "text",
          text: r`Ao entrar num meio mais refringente (maior $n$), a luz se aproxima da normal. A frequência não muda; o comprimento de onda fica $\lambda_n=\frac{\lambda}{n}$.`,
        },
        {
          type: "formula",
          title: "Reflexão interna total",
          text: r`$$\sin\theta_c=\frac{n_2}{n_1}\quad(n_1>n_2)$$ Acima do ângulo crítico, toda a luz reflete. É o princípio das fibras ópticas.`,
        },
        {
          type: "text",
          text: r`**Dispersão:** $n$ depende de $\lambda$ (no vidro, o violeta desvia mais que o vermelho). Prismas separam as cores, e o arco-íris vem da dispersão e reflexão em gotas.`,
        },
        {
          type: "example",
          statement: r`Luz passa do ar para a água ($1{,}33$) a $45°$. Ângulo de refração?`,
          steps: [r`$\sin\theta_2=\frac{\sin45°}{1{,}33}=0{,}532$.`],
          answer: r`$\approx32{,}1°$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Raio a $30°$ num espelho. Ângulo de reflexão?`, r`Igual.`, [r`$30°$.`], r`$30°$`),
      ex(r`Velocidade da luz no vidro ($n=1{,}5$).`, r`$c/n$.`, [r`$2\times10^8$.`], r`$2\times10^8$ m/s`),
      ex(r`Luz entrando na água: aproxima ou afasta da normal?`, r`$n$ maior.`, [r`Aproxima.`], r`Aproxima`),
      ex(r`Ângulo crítico vidro-ar ($n=1{,}5$).`, r`$\arcsin\frac1{1{,}5}$.`, [r`$41{,}8°$.`], r`$\approx41{,}8°$`),
      ex(r`A frequência da luz muda ao entrar na água?`, r`Fixada pela fonte.`, [r`Não.`], r`Não`),
    ],
    [
      ex(r`Ar para vidro ($1{,}5$) a $60°$. Ângulo de refração?`, r`$\sin\theta_2=\frac{0{,}866}{1{,}5}$.`, [r`$0{,}577$.`], r`$\approx35{,}3°$`),
      ex(r`Luz de $600$ nm no ar. Comprimento de onda na água?`, r`$\lambda/n$.`, [r`$\frac{600}{1{,}33}$.`], r`$\approx451$ nm`),
      ex(r`Ângulo crítico diamante-ar ($2{,}42$).`, r`$\arcsin\frac1{2{,}42}$.`, [r`$24{,}4°$.`], r`$\approx24{,}4°$ (por isso brilha tanto)`),
      ex(r`Piscina de $2$ m de profundidade vista de cima. Profundidade aparente?`, r`$\frac{h}{n}$ (incidência quase normal).`, [r`$\frac{2}{1{,}33}$.`], r`$\approx1{,}5$ m`),
      ex(r`Por que uma colher na água parece quebrada?`, r`Refração na superfície.`, [r`A luz da parte submersa refrata ao sair, e a imagem parece mais alta.`], r`Pela refração da luz ao sair da água`),
    ],
    [
      ex(r`Fibra óptica com núcleo $n_1=1{,}50$ e casca $n_2=1{,}46$. Ângulo crítico?`, r`$\arcsin\frac{1{,}46}{1{,}50}$.`, [r`$\arcsin0{,}973$.`], r`$\approx76{,}7°$`),
      ex(r`Abertura numérica dessa fibra: $\sin\theta_{max}=\sqrt{n_1^2-n_2^2}$.`, r`Substitua.`, [r`$\sqrt{2{,}25-2{,}1316}=\sqrt{0{,}1184}$.`], r`$\approx0{,}344$ (aceita até $\approx20°$)`),
      ex(r`Placa de vidro de faces paralelas ($e=1$ cm, $n=1{,}5$) com raio a $45°$. Desvio lateral?`, r`$d=e\frac{\sin(\theta_1-\theta_2)}{\cos\theta_2}$.`, [r`$\theta_2=28{,}1°$; $\frac{\sin16{,}9°}{\cos28{,}1°}=\frac{0{,}291}{0{,}882}$.`], r`$\approx3{,}3$ mm`),
      ex(r`Prisma de $60°$ com $n=1{,}5$: desvio mínimo.`, r`$n=\frac{\sin\frac{A+\delta}{2}}{\sin\frac A2}$.`, [r`$\sin\frac{60+\delta}2=0{,}75$; $\frac{60+\delta}2=48{,}6°$.`], r`$\delta_{min}\approx37{,}2°$`),
      ex(r`Peixe a $1$ m de profundidade olha para cima. Raio do círculo por onde vê o céu?`, r`Ângulo crítico água-ar $48{,}8°$.`, [r`$r=h\tan48{,}8°=1{,}14$.`], r`$\approx1{,}14$ m (janela de Snell)`),
    ],
    [
      ex(r`Mostre a lei de Snell pelo princípio de Fermat (tempo mínimo).`, r`$t=\frac{\sqrt{a^2+x^2}}{v_1}+\frac{\sqrt{b^2+(d-x)^2}}{v_2}$.`, [r`$\frac{dt}{dx}=0$: $\frac{\sin\theta_1}{v_1}=\frac{\sin\theta_2}{v_2}$.`], r`$n_1\sin\theta_1=n_2\sin\theta_2$`),
      ex(r`Por que o arco-íris primário aparece a cerca de $42°$ do ponto antissolar?`, r`Ângulo de desvio mínimo numa gota com uma reflexão interna.`, [r`Há um ângulo em que muitos raios saem concentrados (desvio estacionário), $\approx138°$ de desvio, isto é, $42°$.`], r`Concentração de raios no desvio mínimo da gota`),
      ex(r`Por que o vermelho fica por fora no arco-íris primário?`, r`Dispersão.`, [r`O vermelho tem $n$ menor e sai a ângulo maior ($42{,}3°$) que o violeta ($40{,}6°$).`], r`O vermelho tem índice menor e sai a ângulo maior`),
      ex(r`Miragem na estrada em dia quente: explique.`, r`$n$ do ar varia com a temperatura.`, [r`Perto do asfalto o ar é mais quente e tem $n$ menor; a luz do céu curva para cima e parece vir do chão (como reflexo de água).`], r`Refração gradual no ar mais quente perto do chão`),
      ex(r`Refletância normal ar-vidro: $R=\left(\frac{n-1}{n+1}\right)^2$. Para $n=1{,}5$?`, r`Substitua.`, [r`$\left(\frac{0{,}5}{2{,}5}\right)^2$.`], r`$4\%$`),
    ],
  ],
  moreTopics: [],
};

export const f4EfeitosRefracao: Lesson = {
  slug: "efeitos-da-refracao-e-da-reflexao",
  title: "Efeitos da Refração e da Reflexão",
  summary: "Espelhos planos e esféricos, lentes delgadas, equação dos pontos conjugados, aumento e instrumentos ópticos.",
  goals: [
    "Formar imagens em espelhos e lentes",
    "Usar a equação de Gauss e o aumento",
    "Entender olho, lupa, microscópio e telescópio",
  ],
  sections: [
    {
      id: "imagens",
      title: "Espelhos e lentes",
      blocks: [
        {
          type: "formula",
          title: "Equação dos pontos conjugados",
          text: r`$$\frac1f=\frac1p+\frac1{p'},\qquad m=-\frac{p'}{p}$$ Espelho esférico: $f=\frac R2$. Convenção: $p'>0$ imagem real; $f>0$ espelho côncavo ou lente convergente.`,
        },
        {
          type: "formula",
          title: "Lentes",
          text: r`$$\frac1f=(n-1)\left(\frac1{R_1}-\frac1{R_2}\right),\qquad V=\frac1f\ \text{(dioptrias, com f em metros)}$$`,
        },
        {
          type: "list",
          items: [
            r`**Espelho plano:** imagem virtual, direita, do mesmo tamanho, à mesma distância atrás do espelho.`,
            r`**Miopia:** imagem antes da retina, corrige com lente divergente. **Hipermetropia:** depois, com convergente.`,
            r`**Lupa:** objeto dentro da distância focal: imagem virtual ampliada.`,
            r`**Microscópio** e **telescópio:** duas lentes; o aumento é o produto dos aumentos (ou a razão das focais, no telescópio).`,
          ],
        },
        {
          type: "example",
          statement: r`Objeto a $30$ cm de uma lente convergente de $f=10$ cm. Posição e aumento da imagem?`,
          steps: [r`$\frac1{p'}=\frac1{10}-\frac1{30}=\frac2{30}$: $p'=15$ cm.`, r`$m=-\frac{15}{30}$.`],
          answer: r`Imagem real a $15$ cm, invertida, com metade do tamanho`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Espelho côncavo de raio $40$ cm. Foco?`, r`$R/2$.`, [r`$20$.`], r`$20$ cm`),
      ex(r`Pessoa a $2$ m de um espelho plano. Distância até sua imagem?`, r`Atrás do espelho.`, [r`$2+2$.`], r`$4$ m`),
      ex(r`Lente de $f=0{,}5$ m. Vergência?`, r`$1/f$.`, [r`$2$.`], r`$2$ di`),
      ex(r`Míope usa lente convergente ou divergente?`, r`Imagem antes da retina.`, [r`Divergente.`], r`Divergente`),
      ex(r`Objeto no foco de uma lente convergente: onde se forma a imagem?`, r`$\frac1{p'}=0$.`, [r`No infinito.`], r`No infinito (raios saem paralelos)`),
    ],
    [
      ex(r`Objeto a $15$ cm de um espelho côncavo de $f=10$ cm. Imagem?`, r`$\frac1{p'}=\frac1{10}-\frac1{15}$.`, [r`$p'=30$ cm; $m=-2$.`], r`Real, a $30$ cm, invertida e duas vezes maior`),
      ex(r`Objeto a $5$ cm da mesma lente ($f=10$ cm). Imagem?`, r`Dentro do foco.`, [r`$\frac1{p'}=\frac1{10}-\frac15=-\frac1{10}$; $m=2$.`], r`Virtual, a $10$ cm do mesmo lado, direita e duas vezes maior`),
      ex(r`Espelho convexo de $f=-20$ cm com objeto a $20$ cm. Imagem?`, r`$\frac1{p'}=-\frac1{20}-\frac1{20}$.`, [r`$p'=-10$; $m=0{,}5$.`], r`Virtual, a $10$ cm atrás, direita e com metade do tamanho`),
      ex(r`Lente biconvexa de vidro ($n=1{,}5$) com raios de $20$ cm. Foco?`, r`$(n-1)\left(\frac1{20}+\frac1{20}\right)$.`, [r`$0{,}5\cdot0{,}1$.`], r`$20$ cm`),
      ex(r`Míope com ponto remoto a $50$ cm. Lente para ver longe?`, r`Imagem do infinito no ponto remoto.`, [r`$f=-50$ cm.`], r`$-2$ di`),
    ],
    [
      ex(r`Duas lentes finas juntas de $+5$ e $-2$ di. Vergência?`, r`Somam.`, [r`$3$.`], r`$+3$ di ($f\approx33$ cm)`),
      ex(r`Lupa de $f=5$ cm com imagem no ponto próximo ($25$ cm). Aumento angular?`, r`$M=1+\frac{25}{f}$.`, [r`$1+5$.`], r`$6\times$`),
      ex(r`Telescópio com objetiva de $1$ m e ocular de $2$ cm. Aumento?`, r`$\frac{f_{ob}}{f_{oc}}$.`, [r`$50$.`], r`$50\times$`),
      ex(r`Microscópio: objetiva com $m=-40$ e ocular de $10\times$. Aumento total?`, r`Produto.`, [r`$-400$.`], r`$400\times$ (invertido)`),
      ex(r`Duas lentes de $f=10$ cm separadas por $30$ cm; objeto a $15$ cm da primeira. Imagem final?`, r`Primeira imagem vira objeto da segunda.`, [r`1ª lente: $\frac1{p'}=\frac1{10}-\frac1{15}$, $p'=30$ cm, exatamente sobre a segunda lente ($m_1=-2$).`, r`Um objeto sobre uma lente fina tem imagem nela mesma, com aumento $1$.`], r`Na posição da segunda lente, com aumento total $-2$`),
    ],
    [
      ex(r`Mostre que, para uma lente, $m=-\frac{p'}{p}$ usando triângulos semelhantes.`, r`Raio que passa pelo centro óptico não desvia.`, [r`Os triângulos objeto-centro e imagem-centro são semelhantes: $\frac{y'}{y}=-\frac{p'}{p}$.`], r`$m=-p'/p$`),
      ex(r`Lente de vidro ($n=1{,}5$, $f=20$ cm no ar) mergulhada na água ($n=1{,}33$). Nova distância focal?`, r`$\frac1f\propto\frac{n_l}{n_m}-1$.`, [r`$\frac{f'}{f}=\frac{0{,}5}{1{,}5/1{,}33-1}=\frac{0{,}5}{0{,}128}$.`], r`$\approx78$ cm`),
      ex(r`Distância mínima entre objeto e imagem real numa lente de foco $f$.`, r`$D=p+p'$; minimize.`, [r`$p=p'=2f$.`], r`$4f$`),
      ex(r`Hipermetrope com ponto próximo a $1$ m quer ler a $25$ cm. Lente?`, r`Objeto a $25$ cm, imagem virtual a $100$ cm.`, [r`$\frac1f=\frac1{0{,}25}-\frac1{1}=3$.`], r`$+3$ di`),
      ex(r`Por que o céu visto por um telescópio aparece invertido, e por que isso não importa na astronomia?`, r`Imagem real da objetiva.`, [r`A objetiva forma uma imagem real invertida que a ocular amplia sem desinverter.`, r`No céu não há "para cima" privilegiado.`], r`A objetiva inverte a imagem; para estrelas isso é irrelevante`),
    ],
  ],
  moreTopics: [],
};

export const f4Interferencia: Lesson = {
  slug: "interferencia",
  title: "Interferência",
  summary: "Coerência, experimento de Young, posição das franjas e intensidade na interferência de duas fendas.",
  goals: [
    "Entender as condições para interferência",
    "Calcular posições de máximos e mínimos de Young",
    "Calcular a intensidade em função da diferença de fase",
  ],
  sections: [
    {
      id: "young",
      title: "Experimento de Young",
      blocks: [
        {
          type: "text",
          text: r`Para ver interferência estável, as fontes precisam ser **coerentes** (diferença de fase constante) e de mesma frequência. Young obteve isso iluminando duas fendas com a mesma fonte, e mostrou que a luz é onda.`,
        },
        {
          type: "formula",
          title: "Franjas de Young",
          text: r`$$\text{máximos: }d\sin\theta=m\lambda,\qquad \text{mínimos: }d\sin\theta=\left(m+\tfrac12\right)\lambda,\qquad y_m\approx\frac{m\lambda L}{d}$$ Espaçamento entre franjas: $\Delta y=\frac{\lambda L}{d}$.`,
        },
        {
          type: "formula",
          title: "Intensidade",
          text: r`$$I=4I_0\cos^2\frac\phi2,\qquad \phi=\frac{2\pi}{\lambda}d\sin\theta$$`,
        },
        {
          type: "example",
          statement: r`Fendas a $0{,}2$ mm, tela a $1$ m, luz de $500$ nm. Distância entre franjas claras?`,
          steps: [r`$\Delta y=\frac{5\times10^{-7}\cdot1}{2\times10^{-4}}$.`],
          answer: r`$2{,}5$ mm`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`O que são fontes coerentes?`, r`Fase.`, [r`Mantêm diferença de fase constante.`], r`Fontes com diferença de fase constante`),
      ex(r`Young: $d=0{,}5$ mm, $L=2$ m, $\lambda=600$ nm. Espaçamento?`, r`$\frac{\lambda L}{d}$.`, [r`$\frac{1{,}2\times10^{-6}}{5\times10^{-4}}$.`], r`$2{,}4$ mm`),
      ex(r`O que acontece com as franjas se $d$ diminui?`, r`$\Delta y\propto1/d$.`, [r`Afastam-se.`], r`Ficam mais espaçadas`),
      ex(r`Diferença de caminho para o primeiro mínimo.`, r`$\frac\lambda2$.`, [r`Meio comprimento.`], r`$\lambda/2$`),
      ex(r`Intensidade no máximo central em função de $I_0$ de uma fenda.`, r`$4I_0$.`, [r`Amplitudes somam.`], r`$4I_0$`),
    ],
    [
      ex(r`Ângulo do segundo máximo com $d=0{,}1$ mm e $\lambda=500$ nm.`, r`$\sin\theta=\frac{2\lambda}d$.`, [r`$0{,}01$.`], r`$\approx0{,}57°$`),
      ex(r`Franjas de $3$ mm com $L=1{,}5$ m e $d=0{,}3$ mm. Comprimento de onda?`, r`$\lambda=\frac{\Delta yd}{L}$.`, [r`$\frac{3\times10^{-3}\cdot3\times10^{-4}}{1{,}5}$.`], r`$600$ nm`),
      ex(r`Intensidade onde $\phi=\pi/2$, se o máximo é $I_{max}$.`, r`$\cos^2\frac\pi4$.`, [r`$0{,}5$.`], r`$I_{max}/2$`),
      ex(r`O experimento é feito na água ($n=1{,}33$). O espaçamento...`, r`$\lambda$ menor.`, [r`$\lambda_n=\lambda/n$.`], r`Diminui pelo fator $1{,}33$`),
      ex(r`Por que duas lâmpadas comuns não produzem franjas?`, r`Coerência.`, [r`A fase de cada uma muda aleatoriamente muito rápido; o padrão se desfaz.`], r`Não são coerentes`),
    ],
    [
      ex(r`Uma lâmina fina ($n=1{,}5$) cobre uma fenda e o máximo central vai para onde estava o 5º máximo ($\lambda=600$ nm). Espessura?`, r`$(n-1)t=5\lambda$.`, [r`$t=\frac{3\times10^{-6}}{0{,}5}$.`], r`$6\,\mu$m`),
      ex(r`Quantos máximos no máximo com $d=2\,\mu$m e $\lambda=500$ nm?`, r`$m\le\frac d\lambda=4$.`, [r`$m=-4\ldots4$, mas $m=\pm4$ está a $90°$.`], r`$7$ (de $m=-3$ a $3$)`),
      ex(r`Luz branca no Young: como fica o padrão?`, r`Cada cor tem seu espaçamento.`, [r`Central branco; franjas coloridas, com o violeta mais perto do centro.`], r`Franja central branca e as outras coloridas`),
      ex(r`Duas antenas de rádio a $\lambda/2$, em fase. Em que direção não há sinal?`, r`Ao longo da linha das antenas.`, [r`Diferença de caminho $\lambda/2$ na direção da linha que as une.`], r`Na direção da linha que une as antenas`),
      ex(r`Interferômetro de Michelson: espelho móvel anda $0{,}1$ mm e passam $316$ franjas. Comprimento de onda?`, r`Cada franja: $\lambda/2$ de deslocamento.`, [r`$\lambda=\frac{2\cdot10^{-4}}{316}$.`], r`$\approx633$ nm`),
    ],
    [
      ex(r`Deduza $I=4I_0\cos^2\frac\phi2$ somando $E_0\sin\omega t$ e $E_0\sin(\omega t+\phi)$.`, r`Soma de senos.`, [r`Amplitude resultante $2E_0\cos\frac\phi2$; $I\propto E^2$.`], r`$I=4I_0\cos^2(\phi/2)$`),
      ex(r`Espelho de Lloyd: a fonte interfere com sua imagem no espelho. A franja junto ao espelho é clara ou escura?`, r`A reflexão inverte a fase.`, [r`Caminhos iguais, mas a refletida tem defasagem $\pi$.`], r`Escura`),
      ex(r`Coerência temporal: um laser com largura $\Delta f=1$ MHz tem comprimento de coerência de...`, r`$\ell_c=\frac{c}{\Delta f}$.`, [r`$\frac{3\times10^8}{10^6}$.`], r`$\approx300$ m`),
      ex(r`LIGO detecta ondas gravitacionais medindo mudanças de comprimento de $10^{-18}$ m em braços de $4$ km. Por que interferometria?`, r`Fase é sensível a frações de $\lambda$.`, [r`Uma variação de caminho muda a fase; com luz de muita potência e várias reflexões mede-se uma fração ínfima de $\lambda$.`], r`A interferência converte diferenças de caminho minúsculas em mudanças de intensidade`),
      ex(r`Young com elétrons: $d=1\,\mu$m, $\lambda=0{,}05$ nm (elétrons de $\sim600$ eV), $L=1$ m. Espaçamento?`, r`$\frac{\lambda L}{d}$.`, [r`$\frac{5\times10^{-11}}{10^{-6}}$.`], r`$50\,\mu$m (elétrons também interferem)`),
    ],
  ],
  moreTopics: [],
};

export const f4FilmesFinos: Lesson = {
  slug: "interferencia-em-filmes-finos",
  title: "Interferência em Filmes Finos",
  summary: "Mudança de fase na reflexão, cores de bolhas e manchas de óleo, películas antirreflexo e anéis de Newton.",
  goals: [
    "Saber quando a reflexão inverte a fase",
    "Montar a condição de interferência num filme fino",
    "Projetar películas antirreflexo",
  ],
  sections: [
    {
      id: "filmes",
      title: "Filmes finos",
      blocks: [
        {
          type: "text",
          text: r`Na reflexão vinda de um meio de índice **menor** para um **maior**, a onda inverte a fase (ganha $\lambda/2$). Vindo do maior para o menor, não inverte. Num filme de espessura $t$ e índice $n$, a luz refletida nas duas faces percorre $2t$ a mais dentro do filme.`,
        },
        {
          type: "formula",
          title: "Condições (incidência normal)",
          text: r`Com **uma** inversão de fase (bolha de sabão no ar): $$2nt=\left(m+\tfrac12\right)\lambda\ \text{(claro)},\qquad 2nt=m\lambda\ \text{(escuro)}$$ Com **zero ou duas** inversões, as condições se trocam.`,
        },
        {
          type: "example",
          statement: r`Película antirreflexo de $\mathrm{MgF_2}$ ($n=1{,}38$) sobre vidro ($n=1{,}5$) para $550$ nm. Menor espessura?`,
          steps: [r`Duas inversões (ar→filme e filme→vidro): para destrutiva, $2nt=\frac\lambda2$.`, r`$t=\frac{550}{4\cdot1{,}38}$.`],
          answer: r`$t\approx99{,}6$ nm`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Reflexão ar→vidro inverte a fase?`, r`Menor para maior.`, [r`Sim.`], r`Sim`),
      ex(r`Reflexão vidro→ar inverte a fase?`, r`Maior para menor.`, [r`Não.`], r`Não`),
      ex(r`Por que bolhas de sabão são coloridas?`, r`Espessura e cores.`, [r`Cada espessura reforça cores diferentes por interferência.`], r`Interferência em filme fino, que depende da espessura`),
      ex(r`Uma bolha fica escura no topo antes de estourar. Por quê?`, r`$t\to0$ com uma inversão.`, [r`Com espessura quase nula, as reflexões se cancelam (só uma inverte a fase).`], r`Espessura quase zero dá interferência destrutiva`),
      ex(r`Comprimento de onda de $600$ nm dentro de um filme de $n=1{,}5$.`, r`$\lambda/n$.`, [r`$400$.`], r`$400$ nm`),
    ],
    [
      ex(r`Bolha de sabão ($n=1{,}33$) de $100$ nm. Que comprimento de onda reflete mais forte (no visível)?`, r`$2nt=(m+\frac12)\lambda$.`, [r`$\lambda=\frac{266}{m+0{,}5}$: $m=0$ dá $532$ nm.`], r`$\approx532$ nm (verde)`),
      ex(r`Mancha de óleo ($n=1{,}45$) sobre água ($1{,}33$) com $t=200$ nm. Cor refletida?`, r`Uma inversão (ar→óleo).`, [r`$\lambda=\frac{580}{m+0{,}5}$: $m=0$: $1160$ (IV); $m=1$: $387$ (violeta/UV).`], r`$\approx387$ nm, no limite do violeta`),
      ex(r`Menor espessura de bolha ($n=1{,}33$) que aparece escura para $600$ nm (além de zero).`, r`$2nt=m\lambda$ com $m=1$.`, [r`$t=\frac{600}{2{,}66}$.`], r`$\approx226$ nm`),
      ex(r`Película antirreflexo ($n=1{,}25$) sobre vidro para $500$ nm. Espessura mínima?`, r`$\frac{\lambda}{4n}$.`, [r`$\frac{500}{5}$.`], r`$100$ nm`),
      ex(r`Cunha de ar entre duas placas de vidro: franjas espaçadas de $1$ mm com $\lambda=500$ nm. Ângulo da cunha?`, r`Espessura muda $\lambda/2$ por franja.`, [r`$\alpha=\frac{\lambda/2}{\Delta x}=\frac{2{,}5\times10^{-7}}{10^{-3}}$.`], r`$2{,}5\times10^{-4}$ rad`),
    ],
    [
      ex(r`Anéis de Newton: lente de raio $R$ sobre vidro plano. Raio do anel escuro de ordem $m$?`, r`Espessura $t\approx\frac{r^2}{2R}$; uma inversão: escuro em $2t=m\lambda$.`, [r`$\frac{r^2}{R}=m\lambda$.`], r`$r_m=\sqrt{m\lambda R}$`),
      ex(r`Com $R=2$ m e $\lambda=589$ nm, raio do 10º anel escuro.`, r`$\sqrt{m\lambda R}$.`, [r`$\sqrt{10\cdot5{,}89\times10^{-7}\cdot2}$.`], r`$\approx3{,}4$ mm`),
      ex(r`Por que a película antirreflexo só funciona perfeitamente para uma cor?`, r`$t=\lambda/4n$.`, [r`A espessura é ajustada para um $\lambda$; outras cores ficam parcialmente refletidas (por isso as lentes parecem arroxeadas).`], r`A condição de $\lambda/4$ vale para um comprimento de onda só`),
      ex(r`Índice ideal da película antirreflexo para cancelamento total entre ar e vidro ($n=1{,}5$)?`, r`Amplitudes refletidas iguais: $n_f=\sqrt{n_vn_{ar}}$.`, [r`$\sqrt{1{,}5}$.`], r`$\approx1{,}22$`),
      ex(r`Filme de espessura $t$ visto a um ângulo $\theta_r$ (dentro do filme). Como fica a diferença de caminho?`, r`Caminho extra efetivo.`, [r`$2nt\cos\theta_r$.`], r`$2nt\cos\theta_r$: as cores mudam com o ângulo de visão`),
    ],
    [
      ex(r`Espelho dielétrico: camadas alternadas de $\lambda/4$. Por que refletem quase $100\%$?`, r`Todas as reflexões em fase.`, [r`Cada interface reflete um pouco, e com espessuras de $\lambda/4$ todas as reflexões chegam em fase e se somam.`], r`Interferência construtiva de muitas reflexões`),
      ex(r`Iridescência das asas de borboletas e penas de pavão vem de quê?`, r`Cor estrutural.`, [r`Estruturas em camadas finas que produzem interferência (não pigmentos).`], r`Interferência em estruturas finas (cor estrutural)`),
      ex(r`Um filme de óleo de $500$ nm ($n=1{,}5$) sobre água: que cores do visível somem da reflexão?`, r`Uma inversão: escuro quando $2nt=m\lambda$.`, [r`$\lambda=\frac{1500}{m}$: $m=3$: $500$ nm; $m=2$: $750$.`], r`Somem $\approx500$ nm (e $750$ nm no limite)`),
      ex(r`Por que filmes grossos (como uma janela) não mostram cores de interferência?`, r`Coerência e muitas ordens.`, [r`Com espessura muito maior que o comprimento de coerência da luz branca, e muitas ordens sobrepostas, as cores se misturam.`], r`Muitas ordens se sobrepõem e a luz deixa de ser coerente`),
      ex(r`Um filme ($n=1{,}5$) no ar reflete com máximos consecutivos em $600$ nm e $428{,}6$ nm. Espessura?`, r`Uma inversão: $2nt=\left(m+\frac12\right)\lambda$, com ordens $m$ e $m+1$.`, [r`$(m+0{,}5)\cdot600=(m+1{,}5)\cdot428{,}6$: $171{,}4m=342{,}9$, $m=2$.`, r`$2nt=2{,}5\cdot600=1500$ nm.`], r`$t=500$ nm`),
    ],
  ],
  moreTopics: [],
};

export const f4Difracao: Lesson = {
  slug: "difracao",
  title: "Difração",
  summary: "Difração por fenda única, posição dos mínimos, intensidade, difração por abertura circular e critério de Rayleigh.",
  goals: [
    "Calcular os mínimos da difração por uma fenda",
    "Usar o critério de Rayleigh para resolução",
    "Relacionar abertura e espalhamento angular",
  ],
  sections: [
    {
      id: "fenda",
      title: "Fenda única e abertura circular",
      blocks: [
        {
          type: "formula",
          title: "Fenda de largura a",
          text: r`$$\text{mínimos: }a\sin\theta=m\lambda\ (m=\pm1,\pm2\ldots),\qquad I=I_m\left(\frac{\sin\alpha}{\alpha}\right)^2,\ \alpha=\frac{\pi a\sin\theta}{\lambda}$$ O máximo central tem o dobro da largura dos laterais.`,
        },
        {
          type: "formula",
          title: "Abertura circular e Rayleigh",
          text: r`$$\sin\theta_1=1{,}22\frac{\lambda}{D}$$ Dois pontos são resolvidos quando o máximo de um cai no primeiro mínimo do outro.`,
        },
        {
          type: "text",
          text: r`Quanto menor a abertura em relação a $\lambda$, mais a onda se espalha. Por isso ouvimos atrás de muros (som tem $\lambda$ de metros) mas não vemos.`,
        },
        {
          type: "example",
          statement: r`Fenda de $0{,}1$ mm com luz de $600$ nm, tela a $2$ m. Largura do máximo central?`,
          steps: [r`$y_1=\frac{\lambda L}{a}=\frac{6\times10^{-7}\cdot2}{10^{-4}}=12$ mm.`, r`Largura $2y_1$.`],
          answer: r`$24$ mm`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Primeiro mínimo para $a=10\lambda$.`, r`$\sin\theta=\lambda/a$.`, [r`$0{,}1$.`], r`$\approx5{,}7°$`),
      ex(r`Fenda mais estreita: o máximo central fica mais largo ou estreito?`, r`$\theta\propto\lambda/a$.`, [r`Mais largo.`], r`Mais largo`),
      ex(r`Por que ouvimos alguém atrás de uma porta aberta sem vê-lo?`, r`$\lambda$ do som e da luz.`, [r`Som tem $\lambda$ comparável à porta e difrata muito; a luz quase não.`], r`O som difrata muito mais que a luz`),
      ex(r`Intensidade no primeiro mínimo.`, r`$\sin\alpha=0$ com $\alpha\ne0$.`, [r`Zero.`], r`Zero`),
      ex(r`O que é o critério de Rayleigh?`, r`Resolução.`, [r`Máximo de uma imagem sobre o primeiro mínimo da outra.`], r`O limite para separar duas fontes pontuais`),
    ],
    [
      ex(r`Resolução angular do olho (pupila de $3$ mm, $\lambda=550$ nm).`, r`$1{,}22\lambda/D$.`, [r`$\frac{1{,}22\cdot5{,}5\times10^{-7}}{3\times10^{-3}}$.`], r`$\approx2{,}2\times10^{-4}$ rad`),
      ex(r`A que distância o olho separa dois faróis a $1{,}5$ m?`, r`$d=\frac{s}{\theta}$.`, [r`$\frac{1{,}5}{2{,}2\times10^{-4}}$.`], r`$\approx6{,}8$ km`),
      ex(r`Fenda com primeiro mínimo a $30°$ para $\lambda=500$ nm. Largura?`, r`$a=\lambda/\sin\theta$.`, [r`$\frac{500}{0{,}5}$.`], r`$1\,\mu$m`),
      ex(r`Telescópio de $2{,}4$ m (Hubble) a $550$ nm: resolução angular.`, r`$1{,}22\lambda/D$.`, [r`$2{,}8\times10^{-7}$ rad.`], r`$\approx0{,}06''$ (segundos de arco)`),
      ex(r`Intensidade no ponto em que $\alpha=\pi/2$.`, r`$\left(\frac{\sin\alpha}\alpha\right)^2$.`, [r`$\frac{1}{(\pi/2)^2}$.`], r`$\approx0{,}405I_m$`),
    ],
    [
      ex(r`Intensidade do primeiro máximo lateral (aprox. em $\alpha=1{,}43\pi$).`, r`$\left(\frac{\sin\alpha}\alpha\right)^2$.`, [r`$\sin(1{,}43\pi)=-0{,}976$; $\frac{0{,}952}{20{,}2}$.`], r`$\approx4{,}7\%$ do central`),
      ex(r`Por que pontos na tela de TV vistos de longe parecem uma imagem contínua?`, r`Resolução do olho.`, [r`A distância entre pontos fica abaixo do limite de resolução angular.`], r`O olho não resolve pontos tão próximos angularmente`),
      ex(r`Radar de $3$ cm com antena de $1$ m: largura angular do feixe.`, r`$\theta\approx1{,}22\lambda/D$.`, [r`$0{,}0366$ rad.`], r`$\approx2{,}1°$`),
      ex(r`Mínimo da fenda coincide com o 3º máximo de interferência numa fenda dupla. Relação entre $d$ e $a$?`, r`$a\sin\theta=\lambda$ e $d\sin\theta=3\lambda$.`, [r`$d=3a$.`], r`$d=3a$ (o 3º máximo some)`),
      ex(r`Laser de $1$ mm de feixe e $633$ nm apontado para a Lua ($3{,}8\times10^8$ m). Tamanho da mancha?`, r`$2\cdot1{,}22\frac\lambda DL$.`, [r`$2\cdot7{,}7\times10^{-4}\cdot3{,}8\times10^8$.`], r`$\approx590$ km`),
    ],
    [
      ex(r`Deduza a posição dos mínimos dividindo a fenda em duas metades.`, r`Pares de raios defasados de $\lambda/2$.`, [r`Cada raio da metade de cima tem um par na de baixo a $\frac a2$; se $\frac a2\sin\theta=\frac\lambda2$, cancelam-se dois a dois.`], r`$a\sin\theta=\lambda$ (e múltiplos)`),
      ex(r`Por que os grandes radiotelescópios são tão grandes?`, r`$\theta\propto\lambda/D$.`, [r`Ondas de rádio têm $\lambda$ de cm a m; para boa resolução, $D$ precisa ser enorme (ou interferometria entre antenas distantes).`], r`Para compensar o grande $\lambda$`),
      ex(r`Interferometria de base muito longa (VLBI) com antenas a $10\,000$ km em $\lambda=1{,}3$ mm. Resolução?`, r`$\lambda/D$.`, [r`$1{,}3\times10^{-10}$ rad.`], r`$\approx25$ microssegundos de arco (foi como se fotografou um buraco negro)`),
      ex(r`Princípio de Babinet: uma fio fino e uma fenda da mesma largura produzem que padrão?`, r`Aberturas complementares.`, [r`Fora do feixe direto, os padrões de difração são iguais.`], r`O mesmo padrão de difração`),
      ex(r`Câmera de celular com abertura de $2$ mm e pixels de $1\,\mu$m, $f=4$ mm. A difração limita a resolução?`, r`Mancha de Airy: $2{,}44\lambda\frac fD$.`, [r`$2{,}44\cdot0{,}55\cdot2=2{,}7\,\mu$m.`], r`Sim: a mancha ($\approx2{,}7\,\mu$m) é maior que o pixel`),
    ],
  ],
  moreTopics: [],
};

export const f4MultiplasFendas: Lesson = {
  slug: "difracao-por-multiplas-fendas",
  title: "Difração por Múltiplas Fendas",
  summary: "Fenda dupla real (interferência com envoltória de difração), N fendas, máximos principais e secundários.",
  goals: [
    "Combinar interferência e difração na fenda dupla",
    "Contar franjas dentro do máximo central de difração",
    "Entender como N fendas estreitam os máximos",
  ],
  sections: [
    {
      id: "multiplas",
      title: "Fenda dupla real e N fendas",
      blocks: [
        {
          type: "formula",
          title: "Fenda dupla com largura",
          text: r`$$I=I_m\cos^2\beta\left(\frac{\sin\alpha}{\alpha}\right)^2,\qquad \beta=\frac{\pi d\sin\theta}{\lambda},\quad \alpha=\frac{\pi a\sin\theta}{\lambda}$$ A interferência ($\cos^2\beta$) é modulada pela envoltória de difração.`,
        },
        {
          type: "formula",
          title: "N fendas",
          text: r`$$\text{máximos principais: }d\sin\theta=m\lambda,\qquad \text{largura}\propto\frac1N$$ Entre dois máximos principais há $N-1$ mínimos e $N-2$ máximos secundários fracos.`,
        },
        {
          type: "example",
          statement: r`Fenda dupla com $d=0{,}3$ mm e $a=0{,}05$ mm. Quantas franjas claras no máximo central de difração?`,
          steps: [r`O primeiro mínimo de difração coincide com $m=\frac da=6$ (que some).`, r`Ficam $m=-5\ldots5$.`],
          answer: r`$11$ franjas`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Aumentar o número de fendas (mesmo $d$): os máximos principais...`, r`Largura $\propto1/N$.`, [r`Ficam mais estreitos e intensos.`], r`Ficam mais finos e brilhantes`),
      ex(r`A posição dos máximos principais depende de $N$?`, r`$d\sin\theta=m\lambda$.`, [r`Não.`], r`Não, só de $d$ e $\lambda$`),
      ex(r`Com $N=5$ fendas, quantos mínimos entre dois máximos principais?`, r`$N-1$.`, [r`$4$.`], r`$4$`),
      ex(r`E quantos máximos secundários?`, r`$N-2$.`, [r`$3$.`], r`$3$`),
      ex(r`Intensidade do máximo principal com $N$ fendas, em relação a uma fenda.`, r`Amplitudes somam.`, [r`$N^2$.`], r`$N^2$ vezes`),
    ],
    [
      ex(r`$d=4a$: que ordem de interferência some?`, r`Coincide com o mínimo de difração.`, [r`$m=4$.`], r`$m=4$ (e múltiplos)`),
      ex(r`Franjas no máximo central com $d=5a$.`, r`De $-4$ a $4$.`, [r`$9$.`], r`$9$`),
      ex(r`Franjas no primeiro máximo lateral de difração com $d=5a$.`, r`Entre $m=5$ e $m=10$ (exclusivos).`, [r`$6,7,8,9$.`], r`$4$`),
      ex(r`Intensidade da franja $m=1$ com $d=4a$, relativa à central.`, r`$\alpha=\frac\pi4$.`, [r`$\left(\frac{\sin(\pi/4)}{\pi/4}\right)^2=\left(\frac{0{,}707}{0{,}785}\right)^2$.`], r`$\approx81\%$`),
      ex(r`Três fendas: intensidade na direção em que cada par está defasado de $2\pi/3$.`, r`Fasores formam um triângulo fechado.`, [r`Soma vetorial zero.`], r`Zero (é um mínimo)`),
    ],
    [
      ex(r`Mostre que $N$ fendas têm intensidade $I=I_1\frac{\sin^2(N\beta)}{\sin^2\beta}$.`, r`Soma geométrica de fasores.`, [r`$\sum_{k=0}^{N-1}e^{i2k\beta}=\frac{1-e^{i2N\beta}}{1-e^{i2\beta}}$; módulo ao quadrado.`], r`$I=I_1\left(\frac{\sin N\beta}{\sin\beta}\right)^2$`),
      ex(r`Largura angular de um máximo principal (até o primeiro mínimo) com $N$ fendas.`, r`$N\beta$ varia de $\pi$.`, [r`$\Delta(\sin\theta)=\frac{\lambda}{Nd}$.`], r`$\Delta\theta\approx\frac{\lambda}{Nd\cos\theta}$`),
      ex(r`Por que a fenda dupla de Young real mostra franjas que ficam mais fracas longe do centro?`, r`Envoltória.`, [r`A difração de cada fenda limita a intensidade fora do máximo central.`], r`A envoltória de difração de cada fenda atenua as franjas`),
      ex(r`Fendas de $a=2\,\mu$m separadas por $d=6\,\mu$m com $\lambda=500$ nm. Ângulo do primeiro máximo de interferência que falta.`, r`$m=3$.`, [r`$\sin\theta=\frac{3\cdot0{,}5}{6}=0{,}25$.`], r`$\approx14{,}5°$`),
      ex(r`Por que mais fendas dão linhas espectrais mais nítidas?`, r`Largura $\propto1/N$.`, [r`Máximos mais estreitos separam comprimentos de onda próximos.`], r`Os máximos ficam mais estreitos`),
    ],
    [
      ex(r`Raios X em cristais: por que funcionam como uma rede tridimensional?`, r`Espaçamento atômico $\sim\lambda$.`, [r`Átomos espaçados de $\sim0{,}1$ nm espalham raios X de $\lambda$ parecido; interferência dá picos fortes (Bragg).`], r`Os planos atômicos espalham coerentemente`),
      ex(r`Lei de Bragg: $2d\sin\theta=m\lambda$. Cristal com $d=0{,}28$ nm e primeiro pico a $\theta=16°$. $\lambda$?`, r`$m=1$.`, [r`$2\cdot0{,}28\cdot0{,}276$.`], r`$\approx0{,}155$ nm`),
      ex(r`Por que, com $N$ grande, os máximos secundários quase não se veem?`, r`Intensidade relativa.`, [r`Eles têm intensidade da ordem de $\frac{I_{max}}{N^2}$ vezes um fator pequeno.`], r`São muito mais fracos que os principais`),
      ex(r`Um padrão tem máximos principais a cada $2°$ e o 5º some. Ache $d/\lambda$ e $a/\lambda$.`, r`$\sin2°=\frac\lambda d$; $d=5a$.`, [r`$\frac d\lambda=\frac1{0{,}0349}=28{,}7$; $\frac a\lambda=5{,}7$.`], r`$d\approx28{,}7\lambda$ e $a\approx5{,}7\lambda$`),
      ex(r`Antenas em fase ($N$ elementos): como "apontar" o feixe sem girar as antenas?`, r`Defasagem progressiva.`, [r`Introduzir uma fase $\delta$ entre antenas vizinhas desloca o máximo para $d\sin\theta=\frac{\delta\lambda}{2\pi}$.`], r`Controlando a fase entre os elementos (antena de fase controlada)`),
    ],
  ],
  moreTopics: [],
};

export const f4Redes: Lesson = {
  slug: "redes-de-difracao",
  title: "Redes de Difração",
  summary: "Redes de difração, dispersão, poder de resolução e espectroscopia.",
  goals: [
    "Calcular ângulos de máximos numa rede",
    "Calcular dispersão e poder de resolução",
    "Usar redes para medir comprimentos de onda",
  ],
  sections: [
    {
      id: "redes",
      title: "Redes de difração",
      blocks: [
        {
          type: "formula",
          title: "Rede de difração",
          text: r`$$d\sin\theta=m\lambda,\qquad d=\frac{1}{\text{linhas por metro}}$$ Com milhares de linhas, os máximos ficam muito finos: cada cor sai num ângulo próprio.`,
        },
        {
          type: "formula",
          title: "Dispersão e resolução",
          text: r`$$D=\frac{d\theta}{d\lambda}=\frac{m}{d\cos\theta},\qquad R=\frac{\lambda}{\Delta\lambda}=Nm$$ $N$ é o número de linhas iluminadas.`,
        },
        {
          type: "example",
          statement: r`Rede de $600$ linhas/mm com luz de $500$ nm. Ângulo de primeira ordem e ordem máxima?`,
          steps: [r`$d=1{,}667\,\mu$m; $\sin\theta=\frac{0{,}5}{1{,}667}=0{,}3$.`, r`$m\le\frac{d}{\lambda}=3{,}3$.`],
          answer: r`$\approx17{,}5°$ e até a $3$ª ordem`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Rede de $1000$ linhas/mm: espaçamento?`, r`$1/1000$ mm.`, [r`$1\,\mu$m.`], r`$1\,\mu$m`),
      ex(r`Mesma rede com $500$ nm: primeira ordem?`, r`$\sin\theta=0{,}5$.`, [r`$30°$.`], r`$30°$`),
      ex(r`Segunda ordem existe?`, r`$\sin\theta=1$.`, [r`Fica a $90°$: não se observa.`], r`Não (cairia a $90°$)`),
      ex(r`Na rede, qual cor se desvia mais: vermelho ou violeta?`, r`$\sin\theta\propto\lambda$.`, [r`Vermelho.`], r`Vermelho`),
      ex(r`O CD funciona como rede de difração. Por quê?`, r`Trilhas espaçadas.`, [r`Trilhas a $\sim1{,}6\,\mu$m refletem como uma rede, separando as cores.`], r`Suas trilhas regulares difratam a luz`),
    ],
    [
      ex(r`Linhas de $589{,}0$ e $589{,}6$ nm do sódio: que resolução é necessária?`, r`$\frac{\lambda}{\Delta\lambda}$.`, [r`$\frac{589}{0{,}6}$.`], r`$R\approx982$`),
      ex(r`Quantas linhas iluminadas resolvem esse par em segunda ordem?`, r`$N=\frac Rm$.`, [r`$491$.`], r`$\approx491$`),
      ex(r`Rede com $d=2\,\mu$m: separação angular de $500$ e $510$ nm em primeira ordem.`, r`$\arcsin$ de cada.`, [r`$14{,}48°$ e $14{,}77°$.`], r`$\approx0{,}29°$`),
      ex(r`Luz de comprimento desconhecido sai a $20°$ em primeira ordem numa rede de $500$ linhas/mm.`, r`$\lambda=d\sin\theta$.`, [r`$2000\cdot0{,}342$ nm.`], r`$\approx684$ nm`),
      ex(r`Dispersão em primeira ordem perto de $\theta=0$ com $d=2\,\mu$m.`, r`$\frac{m}{d}$.`, [r`$\frac{1}{2000\text{ nm}}$ rad/nm.`], r`$5\times10^{-4}$ rad/nm ($\approx0{,}029°$/nm)`),
    ],
    [
      ex(r`Espectro de segunda ordem do violeta ($400$ nm) se sobrepõe à primeira ordem de que $\lambda$?`, r`$2\cdot400=1\cdot\lambda$.`, [r`$800$.`], r`$800$ nm (vermelho extremo/IV): as ordens se sobrepõem`),
      ex(r`Rede de $5$ cm com $600$ linhas/mm. Poder de resolução em terceira ordem?`, r`$N=30\,000$.`, [r`$Nm$.`], r`$90\,000$`),
      ex(r`Com essa rede, menor $\Delta\lambda$ resolvido em $600$ nm.`, r`$\lambda/R$.`, [r`$\frac{600}{90\,000}$.`], r`$\approx0{,}0067$ nm`),
      ex(r`Por que a rede é preferida ao prisma em espectroscopia de precisão?`, r`Resolução e linearidade.`, [r`Resolução muito maior e dispersão quase linear em $\lambda$, fácil de calibrar.`], r`Maior resolução e dispersão previsível`),
      ex(r`Espectro de estrela mostra linha do hidrogênio ($656{,}3$ nm) em $656{,}8$ nm. Velocidade radial ($v\ll c$)?`, r`$\frac{\Delta\lambda}{\lambda}c$.`, [r`$\frac{0{,}5}{656{,}3}\cdot3\times10^8$.`], r`$\approx229$ km/s, afastando-se`),
    ],
    [
      ex(r`Deduza $R=Nm$ a partir da largura dos máximos.`, r`Máximo de $\lambda+\Delta\lambda$ sobre o mínimo vizinho de $\lambda$.`, [r`Largura em $\sin\theta$: $\frac{\lambda}{Nd}$. Deslocamento: $\frac{m\Delta\lambda}{d}$.`, r`Iguale: $\frac{\lambda}{\Delta\lambda}=Nm$.`], r`$R=Nm$`),
      ex(r`Incidência oblíqua de ângulo $\theta_i$: equação da rede.`, r`Diferença de caminho na entrada e na saída.`, [r`$d(\sin\theta_m-\sin\theta_i)=m\lambda$.`], r`$d(\sin\theta_m-\sin\theta_i)=m\lambda$`),
      ex(r`Rede "blazed" (com perfil inclinado): para que serve?`, r`Concentrar luz numa ordem.`, [r`Inclina as faces para que a reflexão especular coincida com uma ordem desejada, aumentando o brilho ali.`], r`Para concentrar a energia numa ordem específica`),
      ex(r`Espectrômetro precisa separar $0{,}01$ nm em $500$ nm usando a primeira ordem. Quantas linhas, no mínimo?`, r`$R=\frac{500}{0{,}01}$.`, [r`$N=50\,000$.`], r`$50\,000$ linhas`),
      ex(r`Por que redes em espectrógrafos astronômicos são enormes?`, r`$R=Nm$ e luz coletada.`, [r`Mais linhas aumentam a resolução; área grande capta mais luz de objetos fracos.`], r`Para ter mais linhas (resolução) e captar mais luz`),
    ],
  ],
  moreTopics: [],
};
