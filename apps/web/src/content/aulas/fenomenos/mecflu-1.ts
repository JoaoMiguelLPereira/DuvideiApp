import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const estaticaFluidos: Lesson = {
  slug: "estatica-dos-fluidos",
  title: "Estática dos Fluidos",
  summary: "Pressão hidrostática, manômetros, forças em superfícies submersas, empuxo e movimento de corpo rígido.",
  goals: [
    "Calcular pressões com a lei de Stevin e usar manômetros",
    "Calcular a força e o centro de pressão em superfícies planas e curvas",
    "Aplicar o princípio de Arquimedes e a estabilidade",
    "Tratar fluidos em aceleração e rotação",
  ],
  sections: [
    {
      id: "pressao",
      title: "Pressão",
      blocks: [
        {
          type: "formula",
          title: "Lei de Stevin",
          text: r`$$p=p_0+\rho g h.$$ A pressão cresce com a profundidade e é a mesma em todos os pontos de mesma altura num mesmo fluido em repouso.`,
        },
        {
          type: "list",
          items: [
            r`**Absoluta** $=$ atmosférica $+$ **manométrica**. $1$ atm $=101{,}3$ kPa $\approx10{,}3$ m de água $=760$ mm de mercúrio.`,
            r`**Pascal:** uma variação de pressão se transmite a todo o fluido. Prensa hidráulica: $\frac{F_1}{A_1}=\frac{F_2}{A_2}$.`,
            r`**Manômetros:** caminhe pelo tubo somando $\rho gh$ ao descer e subtraindo ao subir. Num tubo em U com mercúrio, $\Delta p\approx(\rho_{Hg}-\rho)g\,\Delta h$.`,
          ],
        },
      ],
    },
    {
      id: "superficies",
      title: "Forças em superfícies",
      blocks: [
        {
          type: "formula",
          title: "Superfície plana",
          text: r`$$F=\rho g\,h_c\,A,\qquad y_{cp}=y_c+\frac{I_c}{y_c\,A},$$ com $h_c$ a profundidade do centroide e $y$ medido ao longo do plano a partir da superfície. O centro de pressão fica **abaixo** do centroide. Comporta retangular vertical com topo na superfície: $y_{cp}=\frac23$ da altura.`,
        },
        {
          type: "text",
          text: r`**Superfície curva:** a componente horizontal é a força sobre a projeção vertical; a vertical é o peso do fluido acima da superfície (real ou imaginário).`,
        },
      ],
    },
    {
      id: "empuxo",
      title: "Empuxo e corpo rígido",
      blocks: [
        {
          type: "formula",
          title: "Arquimedes",
          text: r`$E=\rho_{fluido}\,g\,V_{submerso}$. Um corpo flutuando tem fração submersa $\frac{\rho_{corpo}}{\rho_{fluido}}$. Estabilidade: o metacentro precisa ficar acima do centro de gravidade.`,
        },
        {
          type: "list",
          items: [
            r`Tanque com aceleração horizontal $a$: a superfície inclina com $\tan\theta=\frac{a}{g}$.`,
            r`Tanque girando a $\omega$: superfície parabólica, $z=\frac{\omega^2r^2}{2g}$ acima do ponto central.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Pressão manométrica a $10$ m de profundidade na água ($g=10$).`, r`$\rho gh$.`, [r`$1000\cdot10\cdot10$.`], r`$100$ kPa`),
      ex(r`Relação entre pressão absoluta e manométrica.`, r`Atmosfera.`, [r`$p_{abs}=p_{atm}+p_{man}$.`], r`$p_{abs}=p_{atm}+p_{man}$`),
      ex(r`Enuncie o princípio de Arquimedes.`, r`Volume deslocado.`, [r`O empuxo é igual ao peso do fluido deslocado.`], r`$E=\rho gV_{sub}$`),
      ex(r`Quantos metros de água equivalem a $1$ atm?`, r`$\frac{101\,300}{9810}$.`, [r`$\approx10{,}3$.`], r`$\approx10{,}3$ m`),
      ex(r`Enuncie o princípio de Pascal.`, r`Transmissão.`, [r`Variações de pressão se transmitem integralmente ao fluido.`], r`A pressão se transmite a todo o fluido`),
    ],
    [
      ex(r`Manômetro em U com mercúrio e desnível de $0{,}2$ m (ar dos dois lados). $\Delta p$?`, r`$\rho_{Hg}=13\,600$.`, [r`$13\,600\cdot9{,}81\cdot0{,}2$.`], r`$\approx26{,}7$ kPa`),
      ex(r`Prensa hidráulica com áreas de $10$ e $1000$ cm² e $100$ N no pistão pequeno. Força no grande?`, r`Mesma pressão.`, [r`$100\cdot100$.`], r`$10\,000$ N`),
      ex(r`Madeira com $\rho=600$ kg/m³ flutua na água. Fração submersa?`, r`$\frac{\rho_c}{\rho_f}$.`, [r`$\frac{600}{1000}$.`], r`$60\%$`),
      ex(r`Comporta vertical de $2$ m de largura e $3$ m de altura, topo na superfície. Força?`, r`$h_c=1{,}5$ m, $A=6$ m².`, [r`$9810\cdot1{,}5\cdot6$.`], r`$\approx88{,}3$ kN`),
      ex(r`Tanque com $2$ m de óleo ($\rho=800$) sobre $1$ m de água. Pressão manométrica no fundo?`, r`Some as camadas.`, [r`$800\cdot9{,}81\cdot2+1000\cdot9{,}81\cdot1$.`], r`$\approx25{,}5$ kPa`),
    ],
    [
      ex(r`Centro de pressão da comporta anterior.`, r`$I_c=\frac{2\cdot3^3}{12}=4{,}5$.`, [r`$1{,}5+\frac{4{,}5}{1{,}5\cdot6}$.`], r`$2$ m abaixo da superfície`),
      ex(r`Pedra de $3$ kg e $1$ L submersa na água ($g=10$). Peso aparente?`, r`Peso menos empuxo.`, [r`$30-10$.`], r`$20$ N`),
      ex(r`Que fração de um iceberg ($917$ kg/m³) fica submersa no mar ($1025$ kg/m³)?`, r`Razão das densidades.`, [r`$\frac{917}{1025}$.`], r`$\approx89\%$`),
      ex(r`Caminhão-tanque acelera a $5$ m/s² ($g=10$). Inclinação da superfície?`, r`$\tan\theta=\frac ag$.`, [r`$\arctan0{,}5$.`], r`$\approx26{,}6^\circ$`),
      ex(r`Balsa de $2\times3$ m recebe $600$ kg de carga. Quanto afunda a mais?`, r`Volume extra deslocado.`, [r`$\frac{600}{1000\cdot6}$ m.`], r`$10$ cm`),
    ],
    [
      ex(r`Superfície em quarto de círculo, raio $2$ m e largura $1$ m, com água acima. Componentes da força?`, r`Horizontal na projeção; vertical é o peso da água.`, [r`$F_H=9810\cdot1\cdot2\approx19{,}6$ kN.`, r`$F_V=9810\cdot\frac{\pi\cdot4}{4}\approx30{,}8$ kN.`], r`$F_H\approx19{,}6$ kN e $F_V\approx30{,}8$ kN`),
      ex(r`Recipiente gira a $10$ rad/s. Quanto a superfície sobe a $0{,}2$ m do eixo ($g=10$)?`, r`$\frac{\omega^2r^2}{2g}$.`, [r`$\frac{100\cdot0{,}04}{20}$.`], r`$0{,}2$ m`),
      ex(r`Condição de estabilidade de um corpo flutuante.`, r`Metacentro.`, [r`Altura metacêntrica $\overline{GM}>0$.`], r`Metacentro acima do centro de gravidade`),
      ex(r`Por que o centro de pressão fica abaixo do centroide?`, r`Distribuição da pressão.`, [r`A pressão cresce com a profundidade, então a parte de baixo empurra mais.`], r`A pressão aumenta para baixo`),
      ex(r`Barômetro de água: que altura indicaria $1$ atm?`, r`$h=\frac{p}{\rho g}$.`, [r`$\frac{101\,300}{9810}$.`], r`$\approx10{,}3$ m`),
    ],
  ],
  moreTopics: [],
};

export const formaIntegral: Lesson = {
  slug: "forma-integral-para-volume-de-controle",
  title: "Forma Integral para Volume de Controle",
  summary: "Conservação de massa, quantidade de movimento e energia; Bernoulli e equação da energia com perdas.",
  goals: [
    "Aplicar a conservação de massa",
    "Calcular forças com a equação da quantidade de movimento",
    "Usar Bernoulli e a equação da energia com bombas e perdas",
    "Medir velocidades e vazões com Pitot e Venturi",
  ],
  sections: [
    {
      id: "massa",
      title: "Conservação de massa",
      blocks: [
        {
          type: "text",
          text: r`O **volume de controle** é uma região fixa do espaço pela qual o fluido passa. O teorema de transporte de Reynolds transforma leis escritas para um sistema (massa fixa) em balanços sobre o volume de controle: acúmulo $=$ entra $-$ sai.`,
        },
        {
          type: "formula",
          title: "Continuidade em regime permanente",
          text: r`$$\dot m=\rho_1A_1V_1=\rho_2A_2V_2.$$ Incompressível: $Q=A_1V_1=A_2V_2$. Se o diâmetro cai pela metade, a velocidade quadruplica.`,
        },
      ],
    },
    {
      id: "movimento",
      title: "Quantidade de movimento",
      blocks: [
        {
          type: "formula",
          title: "Regime permanente",
          text: r`$$\sum\vec F=\sum_{saídas}\dot m\vec V-\sum_{entradas}\dot m\vec V.$$ As forças incluem pressões nas seções, peso e a força da parede.`,
        },
        {
          type: "list",
          items: [
            r`Jato contra placa perpendicular parada: $F=\rho QV$.`,
            r`Pá que desvia o jato em $180^\circ$: $F=2\rho QV$.`,
            r`Placa se afastando com velocidade $u$: use a velocidade relativa, $F=\rho A(V-u)^2$.`,
          ],
        },
      ],
    },
    {
      id: "energia",
      title: "Bernoulli e energia",
      blocks: [
        {
          type: "formula",
          title: "Bernoulli",
          text: r`$$\frac{p}{\rho g}+\frac{V^2}{2g}+z=\text{constante},$$ válido ao longo de uma linha de corrente, em regime permanente, incompressível e **sem atrito**.`,
        },
        {
          type: "formula",
          title: "Equação da energia",
          text: r`$$\frac{p_1}{\gamma}+\frac{V_1^2}{2g}+z_1+h_B=\frac{p_2}{\gamma}+\frac{V_2^2}{2g}+z_2+h_T+h_L.$$ Potência hidráulica: $P=\gamma QH$; potência no eixo da bomba: $\frac{\gamma QH}{\eta}$.`,
        },
        {
          type: "list",
          items: [
            r`**Torricelli:** saída de um tanque, $V=\sqrt{2gh}$.`,
            r`**Pitot:** $V=\sqrt{\frac{2\Delta p}{\rho}}$.`,
            r`**Venturi:** Bernoulli mais continuidade entre a entrada e a garganta.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Vazão num tubo de $0{,}01$ m² com $2$ m/s.`, r`$Q=AV$.`, [r`$0{,}01\cdot2$.`], r`$0{,}02$ m³/s`),
      ex(r`O diâmetro cai pela metade. E a velocidade?`, r`$A\propto D^2$.`, [r`Área $\frac14$.`], r`Quadruplica`),
      ex(r`Hipóteses de Bernoulli.`, r`Quatro.`, [r`Permanente, incompressível, sem atrito, ao longo de uma linha de corrente.`], r`Permanente, incompressível, invíscido, linha de corrente`),
      ex(r`Vazão mássica de $0{,}02$ m³/s de água.`, r`$\rho Q$.`, [r`$1000\cdot0{,}02$.`], r`$20$ kg/s`),
      ex(r`Velocidade de saída num furo $h$ abaixo da superfície.`, r`Torricelli.`, [r`$\sqrt{2gh}$.`], r`$V=\sqrt{2gh}$`),
    ],
    [
      ex(r`Tubo de $0{,}1$ m com $2$ m/s reduz para $0{,}05$ m. Nova velocidade?`, r`$V_2=V_1\left(\frac{D_1}{D_2}\right)^2$.`, [r`$2\cdot4$.`], r`$8$ m/s`),
      ex(r`Furo a $5$ m de profundidade ($g=10$). Velocidade de saída?`, r`$\sqrt{2gh}$.`, [r`$\sqrt{100}$.`], r`$10$ m/s`),
      ex(r`Jato de água de $0{,}01$ m² a $10$ m/s contra placa perpendicular. Força?`, r`$\rho QV$.`, [r`$Q=0{,}1$; $1000\cdot0{,}1\cdot10$.`], r`$1000$ N`),
      ex(r`Venturi com $2$ m/s na entrada e $8$ m/s na garganta (água). $p_1-p_2$?`, r`$\frac12\rho(V_2^2-V_1^2)$.`, [r`$500\cdot60$.`], r`$30$ kPa`),
      ex(r`Pitot no ar ($\rho=1{,}2$) lê $\Delta p=200$ Pa. Velocidade?`, r`$\sqrt{2\Delta p/\rho}$.`, [r`$\sqrt{333}$.`], r`$\approx18{,}3$ m/s`),
    ],
    [
      ex(r`Bomba com $Q=0{,}05$ m³/s, $H=20$ m e $\eta=0{,}8$ (água). Potência no eixo?`, r`$\frac{\gamma QH}{\eta}$.`, [r`$\frac{9810\cdot0{,}05\cdot20}{0{,}8}$.`], r`$\approx12{,}3$ kW`),
      ex(r`O mesmo jato ($0{,}1$ m³/s a $10$ m/s) numa pá que o desvia $180^\circ$. Força?`, r`A velocidade troca de sinal.`, [r`$\rho Q\cdot2V$.`], r`$2000$ N`),
      ex(r`Tubo horizontal de diâmetro constante: $200$ kPa na entrada e $150$ kPa na saída. Perda de carga?`, r`$V$ e $z$ iguais.`, [r`$\frac{50\,000}{9810}$.`], r`$\approx5{,}1$ m`),
      ex(r`Curva de $90^\circ$ com $\dot m$ e $V$ constantes. Módulo da força do fluido (sem pressão)?`, r`$\vec V$ muda de $x$ para $y$.`, [r`$\Delta\vec V$ tem módulo $V\sqrt2$.`], r`$\dot mV\sqrt2$`),
      ex(r`Como a altura de um tanque varia ao esvaziar por um furo de área $a$?`, r`Continuidade com Torricelli.`, [r`$A\frac{dh}{dt}=-a\sqrt{2gh}$.`], r`$\frac{dh}{dt}=-\frac aA\sqrt{2gh}$`),
    ],
    [
      ex(r`Jato de $0{,}01$ m² a $10$ m/s numa placa que se afasta a $4$ m/s. Força?`, r`Velocidade relativa $6$ m/s.`, [r`$1000\cdot0{,}01\cdot36$.`], r`$360$ N`),
      ex(r`Bocal reduz de $0{,}1$ para $0{,}02$ m², com $0{,}2$ m³/s e saída livre. Pressão na entrada?`, r`$V_1=2$, $V_2=10$ m/s.`, [r`$p_1=\frac12\rho(100-4)$.`], r`$48$ kPa (manométrica)`),
      ex(r`Turbina com $Q=1$ m³/s, queda de $50$ m e $\eta=0{,}9$. Potência?`, r`$\eta\gamma QH$.`, [r`$0{,}9\cdot9810\cdot50$.`], r`$\approx441$ kW`),
      ex(r`O que é o coeficiente de energia cinética $\alpha$?`, r`Perfil não uniforme.`, [r`Corrige $\frac{V^2}{2g}$ para perfis reais: $\alpha=2$ no laminar e $\approx1$ no turbulento.`], r`Correção do perfil de velocidades`),
      ex(r`Sifão com saída $3$ m abaixo da superfície do tanque ($g=10$). Velocidade de saída sem perdas?`, r`Bernoulli entre a superfície e a saída.`, [r`$\sqrt{2\cdot10\cdot3}$.`], r`$\approx7{,}7$ m/s`),
    ],
  ],
  moreTopics: [],
};

export const analiseDiferencial: Lesson = {
  slug: "analise-diferencial-do-movimento-dos-fluidos",
  title: "Análise Diferencial do Movimento dos Fluidos",
  summary: "Campos de velocidade, aceleração material, continuidade, vorticidade, função corrente e Navier-Stokes.",
  goals: [
    "Calcular a aceleração material num campo de velocidades",
    "Verificar a continuidade e usar a função corrente",
    "Calcular vorticidade e reconhecer escoamentos irrotacionais",
    "Resolver casos exatos de Navier-Stokes (Couette e Poiseuille)",
  ],
  sections: [
    {
      id: "cinematica",
      title: "Cinemática",
      blocks: [
        {
          type: "formula",
          title: "Derivada material",
          text: r`$$\vec a=\frac{D\vec V}{Dt}=\frac{\partial\vec V}{\partial t}+(\vec V\cdot\nabla)\vec V.$$ O primeiro termo é a aceleração **local**; o segundo, a **convectiva** (o fluido muda de velocidade porque vai para outro lugar).`,
        },
        {
          type: "formula",
          title: "Vorticidade",
          text: r`$\vec\omega=\nabla\times\vec V$. No plano: $\omega_z=\frac{\partial v}{\partial x}-\frac{\partial u}{\partial y}$. Se $\vec\omega=0$, o escoamento é **irrotacional** e existe um potencial $\phi$ com $\vec V=\nabla\phi$.`,
        },
      ],
    },
    {
      id: "continuidade",
      title: "Continuidade e função corrente",
      blocks: [
        {
          type: "formula",
          title: "Continuidade",
          text: r`$$\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\vec V)=0;\qquad\text{incompressível: }\frac{\partial u}{\partial x}+\frac{\partial v}{\partial y}+\frac{\partial w}{\partial z}=0.$$`,
        },
        {
          type: "text",
          text: r`Em 2D incompressível existe a **função corrente** $\psi$, com $u=\frac{\partial\psi}{\partial y}$ e $v=-\frac{\partial\psi}{\partial x}$, que satisfaz a continuidade automaticamente. As linhas $\psi=$ cte são linhas de corrente, e a vazão entre duas delas é $\psi_2-\psi_1$.`,
        },
      ],
    },
    {
      id: "navier-stokes",
      title: "Navier-Stokes",
      blocks: [
        {
          type: "formula",
          title: "Fluido newtoniano incompressível",
          text: r`$$\rho\frac{D\vec V}{Dt}=-\nabla p+\rho\vec g+\mu\nabla^2\vec V.$$ Sem viscosidade, vira a equação de Euler, que integrada numa linha de corrente dá Bernoulli.`,
        },
        {
          type: "list",
          items: [
            r`**Couette** (placa superior a $U$, folga $h$): $u=\frac{Uy}{h}$ e $\tau=\frac{\mu U}{h}$.`,
            r`**Poiseuille em tubo:** $u=u_{max}\left(1-\frac{r^2}{R^2}\right)$, $u_{med}=\frac{u_{max}}{2}$, $Q=\frac{\pi R^4}{8\mu}\left(-\frac{dp}{dx}\right)$, $\tau_w=\frac R2\left(-\frac{dp}{dx}\right)$.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Condição de continuidade para escoamento incompressível.`, r`Divergente.`, [r`$\nabla\cdot\vec V=0$.`], r`$\nabla\cdot\vec V=0$`),
      ex(r`$u=2x$, $v=-2y$ é incompressível?`, r`Some as derivadas.`, [r`$2-2=0$.`], r`Sim`),
      ex(r`Fórmula da vorticidade no plano.`, r`Rotacional.`, [r`$\omega_z=\frac{\partial v}{\partial x}-\frac{\partial u}{\partial y}$.`], r`$\omega_z=v_x-u_y$`),
      ex(r`O que é a aceleração convectiva?`, r`Mudança de posição.`, [r`Variação de velocidade por mudar de ponto num campo não uniforme, mesmo em regime permanente.`], r`$(\vec V\cdot\nabla)\vec V$`),
      ex(r`Perfil de velocidades no escoamento de Couette.`, r`Placa móvel.`, [r`Linear.`], r`$u=Uy/h$`),
    ],
    [
      ex(r`$u=x$, $v=y$ é incompressível?`, r`$1+1$.`, [r`Divergente $2$.`], r`Não`),
      ex(r`Aceleração de $u=2x$, $v=-2y$ no ponto $(1,1)$.`, r`$a_x=u u_x+vu_y$.`, [r`$a_x=2x\cdot2=4$; $a_y=(-2y)(-2)=4$.`], r`$(4,4)$`),
      ex(r`$\psi=xy$. Velocidades?`, r`$u=\psi_y$, $v=-\psi_x$.`, [r`$u=x$, $v=-y$.`], r`$u=x$, $v=-y$`),
      ex(r`Vorticidade de $u=y$, $v=0$.`, r`$\omega_z=0-1$.`, [r`Diferente de zero.`], r`$\omega_z=-1$: rotacional`),
      ex(r`Relação entre velocidade média e máxima no Poiseuille em tubo.`, r`Perfil parabólico.`, [r`Metade.`], r`$u_{med}=u_{max}/2$`),
    ],
    [
      ex(r`Couette com $U=2$ m/s, $h=2$ mm, $\mu=0{,}1$ Pa·s. Tensão?`, r`$\frac{\mu U}{h}$.`, [r`$\frac{0{,}2}{0{,}002}$.`], r`$100$ Pa`),
      ex(r`$u=3x^2$ (2D incompressível). Ache $v$.`, r`$v_y=-u_x$.`, [r`$\frac{\partial v}{\partial y}=-6x$.`], r`$v=-6xy+f(x)$`),
      ex(r`Se o escoamento é irrotacional e incompressível, que equação o potencial satisfaz?`, r`$\nabla\cdot\nabla\phi$.`, [r`Laplace.`], r`$\nabla^2\phi=0$`),
      ex(r`Linhas $\psi=2$ e $\psi=5$ m²/s. Vazão entre elas (por metro)?`, r`Diferença.`, [r`$5-2$.`], r`$3$ m³/s por metro`),
      ex(r`O que diz cada termo de Navier-Stokes?`, r`Lado direito.`, [r`Inércia $=$ gradiente de pressão $+$ peso $+$ viscosidade.`], r`Inércia, pressão, gravidade e viscosidade`),
    ],
    [
      ex(r`Poiseuille: $R=1$ mm, $\mu=0{,}001$ Pa·s, $-\frac{dp}{dx}=1000$ Pa/m. Vazão?`, r`$\frac{\pi R^4}{8\mu}\left(-\frac{dp}{dx}\right)$.`, [r`$\frac{\pi\cdot10^{-12}\cdot1000}{0{,}008}$.`], r`$\approx3{,}9\times10^{-7}$ m³/s`),
      ex(r`Tensão na parede nesse tubo.`, r`$\frac R2\left(-\frac{dp}{dx}\right)$.`, [r`$0{,}0005\cdot1000$.`], r`$0{,}5$ Pa`),
      ex(r`De onde vem Bernoulli?`, r`Euler.`, [r`Integrando a equação de Euler (Navier-Stokes sem viscosidade) ao longo de uma linha de corrente, em regime permanente e incompressível.`], r`Da equação de Euler integrada`),
      ex(r`Em $u=y$, $v=0$, o fluido gira e deforma. Taxa de rotação?`, r`Metade da vorticidade.`, [r`$\frac12\omega_z=-\frac12$.`], r`$-\frac12$ rad/s (horário)`),
      ex(r`Por que $\psi$ só existe em 2D incompressível (ou axissimétrico)?`, r`Construção.`, [r`Ela é feita para satisfazer identicamente a continuidade com duas componentes.`], r`É construída a partir da continuidade 2D`),
    ],
  ],
  moreTopics: [],
};

export const analiseDimensional: Lesson = {
  slug: "analise-dimensional",
  title: "Análise Dimensional",
  summary: "Dimensões, teorema dos Pi de Buckingham, números adimensionais e semelhança de modelos.",
  goals: [
    "Escrever dimensões de grandezas físicas",
    "Aplicar o teorema dos Pi de Buckingham",
    "Interpretar Reynolds, Froude, Mach, Euler e Weber",
    "Escalar modelos por semelhança de Reynolds ou de Froude",
  ],
  sections: [
    {
      id: "buckingham",
      title: "Teorema dos Pi",
      blocks: [
        {
          type: "text",
          text: r`Toda equação física é dimensionalmente homogênea. Com as dimensões básicas $M$, $L$, $T$: velocidade $LT^{-1}$, força $MLT^{-2}$, pressão $ML^{-1}T^{-2}$, viscosidade dinâmica $ML^{-1}T^{-1}$, potência $ML^2T^{-3}$.`,
        },
        {
          type: "formula",
          title: "Buckingham",
          text: r`Com $n$ variáveis e $k$ dimensões básicas, o problema se escreve com $n-k$ grupos adimensionais $\Pi$.`,
        },
        {
          type: "list",
          items: [
            r`Escolha $k$ variáveis **repetidas** que, juntas, contenham $M$, $L$ e $T$ (em geral $\rho$, $V$, $D$).`,
            r`Combine cada outra variável com elas e iguale os expoentes a zero.`,
          ],
        },
        {
          type: "example",
          statement: r`Força de arrasto $F$ numa esfera depende de $\rho$, $V$, $D$, $\mu$. Grupos?`,
          steps: [r`$5$ variáveis, $3$ dimensões: $2$ grupos.`, r`$\Pi_1=\frac{F}{\rho V^2D^2}$ e $\Pi_2=\frac{\rho VD}{\mu}$.`],
          answer: r`$\frac{F}{\rho V^2D^2}=\varphi(Re)$`,
        },
      ],
    },
    {
      id: "numeros",
      title: "Números adimensionais",
      blocks: [
        {
          type: "list",
          items: [
            r`**Reynolds** $Re=\frac{\rho VL}{\mu}=\frac{VL}{\nu}$: inércia/viscosidade.`,
            r`**Froude** $Fr=\frac{V}{\sqrt{gL}}$: inércia/gravidade; importa com superfície livre.`,
            r`**Mach** $Ma=\frac Vc$: compressibilidade; relevante acima de $0{,}3$.`,
            r`**Euler** $Eu=\frac{\Delta p}{\rho V^2}$; **Weber** $We=\frac{\rho V^2L}{\sigma}$ (tensão superficial).`,
          ],
        },
      ],
    },
    {
      id: "semelhanca",
      title: "Semelhança",
      blocks: [
        {
          type: "text",
          text: r`Modelo e protótipo são semelhantes se têm a mesma forma (geométrica), padrões de velocidade proporcionais (cinemática) e os mesmos grupos adimensionais (dinâmica).`,
        },
        {
          type: "formula",
          title: "Escalas",
          text: r`Mesmo $Re$ com o mesmo fluido: $V_m=V_p\frac{L_p}{L_m}$. Mesmo $Fr$: $V_m=V_p\sqrt{\frac{L_m}{L_p}}$; vazão escala com $\lambda^{5/2}$ e tempo com $\lambda^{1/2}$, $\lambda=\frac{L_m}{L_p}$.`,
        },
        {
          type: "warning",
          text: r`Em geral não dá para igualar $Re$ e $Fr$ ao mesmo tempo com o mesmo fluido. Em navios se iguala o Froude e se corrige o atrito à parte.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Dimensões da viscosidade dinâmica.`, r`$\tau=\mu\frac{du}{dy}$.`, [r`$\frac{ML^{-1}T^{-2}}{T^{-1}}$.`], r`$ML^{-1}T^{-1}$`),
      ex(r`O que o número de Reynolds compara?`, r`Duas forças.`, [r`Inércia e viscosidade.`], r`Inércia/viscosidade`),
      ex(r`Quantos grupos com $5$ variáveis e $3$ dimensões?`, r`$n-k$.`, [r`$5-3$.`], r`$2$`),
      ex(r`Quando o número de Froude importa?`, r`Gravidade.`, [r`Escoamentos com superfície livre (ondas, canais, navios).`], r`Com superfície livre`),
      ex(r`A partir de que Mach a compressibilidade importa?`, r`Regra prática.`, [r`Acima de $\approx0{,}3$.`], r`$Ma>0{,}3$`),
    ],
    [
      ex(r`$Re$ para água ($\nu=10^{-6}$) a $1$ m/s num tubo de $0{,}05$ m.`, r`$\frac{VD}{\nu}$.`, [r`$\frac{0{,}05}{10^{-6}}$.`], r`$50\,000$ (turbulento)`),
      ex(r`Navio a $10$ m/s, modelo $1:10$ por Froude. Velocidade do modelo?`, r`$V_p\sqrt{\lambda}$.`, [r`$10\sqrt{0{,}1}$.`], r`$\approx3{,}16$ m/s`),
      ex(r`Dimensões de potência.`, r`Força vezes velocidade.`, [r`$MLT^{-2}\cdot LT^{-1}$.`], r`$ML^2T^{-3}$`),
      ex(r`Modelo $1:5$ com o mesmo fluido, mesmo $Re$. Velocidade do modelo?`, r`$V_m=V_p\frac{L_p}{L_m}$.`, [r`$5$ vezes.`], r`$5V_p$`),
      ex(r`Escreva os grupos do arrasto numa esfera.`, r`$F,\rho,V,D,\mu$.`, [r`Coeficiente de força e Reynolds.`], r`$\frac{F}{\rho V^2D^2}=\varphi(Re)$`),
    ],
    [
      ex(r`Período de um pêndulo depende de $L$, $g$ e $m$. Grupo adimensional?`, r`A massa não combina.`, [r`$T\sqrt{\frac gL}$ é o único grupo, logo é constante.`], r`$T\sqrt{g/L}=$ cte`),
      ex(r`Carro a $25$ m/s, modelo $1:4$ no túnel de ar por Reynolds. Problema?`, r`$V_m=100$ m/s.`, [r`$Ma\approx0{,}3$: compressibilidade começa a aparecer.`], r`$100$ m/s: efeitos de Mach`),
      ex(r`Grupos da perda de pressão num tubo.`, r`$\Delta p,\rho,V,D,\mu,L,\varepsilon$.`, [r`$7-3=4$ grupos.`], r`$\frac{\Delta p}{\rho V^2}=\varphi\left(Re,\frac LD,\frac\varepsilon D\right)$`),
      ex(r`Mesmo $Re$ e mesmo fluido. Razão entre as forças no modelo e no protótipo?`, r`$F\propto\rho V^2L^2$ e $VL$ é constante.`, [r`$(VL)^2$ igual.`], r`As forças são iguais`),
      ex(r`O que o número de Weber mede?`, r`Tensão superficial.`, [r`Inércia contra tensão superficial (gotas, bolhas, jatos).`], r`Inércia/tensão superficial`),
    ],
    [
      ex(r`Vertedouro com modelo $1:25$ por Froude e $1000$ m³/s no protótipo. Vazão no modelo?`, r`$\lambda^{5/2}$.`, [r`$\frac{1000}{25^{2{,}5}}=\frac{1000}{3125}$.`], r`$0{,}32$ m³/s`),
      ex(r`Nesse modelo, $1$ min corresponde a quanto tempo no protótipo?`, r`$\lambda^{1/2}=\frac15$.`, [r`$5$ vezes mais.`], r`$5$ min`),
      ex(r`Velocidade de ondas $c$ depende de $g$, $\lambda$ e da profundidade $h$. Grupos?`, r`$4-2$.`, [r`$\frac{c}{\sqrt{g\lambda}}$ e $\frac h\lambda$.`], r`$\frac{c}{\sqrt{g\lambda}}=\varphi\left(\frac h\lambda\right)$`),
      ex(r`Por que não se iguala $Re$ e $Fr$ num modelo de navio com água?`, r`Escalas de $V$ contrárias.`, [r`$Re$ pede $V_m$ maior; $Fr$ pede $V_m$ menor. Seria preciso um fluido com $\nu$ muito menor.`], r`Exigem escalas de velocidade incompatíveis`),
      ex(r`Grupo adimensional da potência de uma bomba.`, r`$P,\rho,N,D$.`, [r`Coeficiente de potência.`], r`$\frac{P}{\rho N^3D^5}$`),
    ],
  ],
  moreTopics: [],
};
