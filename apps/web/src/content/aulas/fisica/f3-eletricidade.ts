import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f3Cargas: Lesson = {
  slug: "cargas-eletricas",
  title: "Cargas Elétricas",
  summary: "Carga elétrica, quantização e conservação, condutores e isolantes, eletrização e lei de Coulomb.",
  goals: [
    "Entender quantização e conservação da carga",
    "Descrever os processos de eletrização",
    "Aplicar a lei de Coulomb e somar forças vetorialmente",
  ],
  sections: [
    {
      id: "coulomb",
      title: "Carga e lei de Coulomb",
      blocks: [
        {
          type: "list",
          items: [
            r`Cargas de mesmo sinal se repelem; de sinais opostos se atraem.`,
            r`**Quantização:** $q=ne$, com $e=1{,}6\times10^{-19}$ C. **Conservação:** a carga total de um sistema isolado não muda.`,
            r`**Condutores** têm cargas livres (metais); **isolantes**, não. Eletrização por atrito, contato e indução.`,
          ],
        },
        {
          type: "formula",
          title: "Lei de Coulomb",
          text: r`$$F=k\frac{|q_1q_2|}{r^2},\qquad k=\frac{1}{4\pi\varepsilon_0}=8{,}99\times10^9\ \text{N·m²/C²}$$ Com várias cargas, a força resultante é a **soma vetorial** (superposição).`,
        },
        {
          type: "example",
          statement: r`Duas cargas de $2\,\mu$C a $3$ cm. Força entre elas?`,
          steps: [r`$F=9\times10^9\frac{(2\times10^{-6})^2}{(0{,}03)^2}=9\times10^9\cdot\frac{4\times10^{-12}}{9\times10^{-4}}$.`],
          answer: r`$40$ N (repulsiva)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quantos elétrons formam $-1$ C?`, r`$n=q/e$.`, [r`$\frac{1}{1{,}6\times10^{-19}}$.`], r`$6{,}25\times10^{18}$`),
      ex(r`Duas cargas de $1\,\mu$C a $1$ m. Força?`, r`$kq^2/r^2$.`, [r`$9\times10^9\cdot10^{-12}$.`], r`$9\times10^{-3}$ N`),
      ex(r`Distância dobra: força?`, r`$1/r^2$.`, [r`$\frac14$.`], r`Cai para $1/4$`),
      ex(r`Duas esferas iguais com $+6$ e $-2\,\mu$C se tocam. Carga de cada uma depois?`, r`Média.`, [r`$\frac{6-2}{2}$.`], r`$+2\,\mu$C cada`),
      ex(r`Um corpo pode ter carga de $2{,}4\times10^{-19}$ C?`, r`Múltiplo de $e$?`, [r`$\frac{2{,}4}{1{,}6}=1{,}5$.`], r`Não: não é múltiplo de $e$`),
    ],
    [
      ex(r`Elétron e próton no hidrogênio ($r=5{,}3\times10^{-11}$ m). Força elétrica?`, r`$ke^2/r^2$.`, [r`$\frac{9\times10^9\cdot2{,}56\times10^{-38}}{2{,}81\times10^{-21}}$.`], r`$\approx8{,}2\times10^{-8}$ N`),
      ex(r`Cargas $+q$ em $x=0$ e $+4q$ em $x=3$ m. Onde uma terceira carga fica em equilíbrio?`, r`Entre elas: $\frac{q}{x^2}=\frac{4q}{(3-x)^2}$.`, [r`$3-x=2x$.`], r`$x=1$ m`),
      ex(r`Três cargas de $1\,\mu$C nos vértices de um triângulo equilátero de $1$ m. Força numa delas?`, r`Duas forças de $9$ mN a $60°$.`, [r`$2\cdot9\times10^{-3}\cos30°$.`], r`$\approx15{,}6$ mN`),
      ex(r`Duas esferas iguais se repelem com $0{,}9$ N a $10$ cm com cargas iguais. Carga de cada?`, r`$q=r\sqrt{F/k}$.`, [r`$0{,}1\sqrt{10^{-10}}$.`], r`$1\,\mu$C`),
      ex(r`Como eletrizar uma esfera metálica por indução com carga positiva usando um bastão negativo?`, r`Aproxime, aterre, desligue o terra, afaste.`, [r`O bastão repele elétrons para o terra; corta-se o terra com o bastão perto; a esfera fica com falta de elétrons.`], r`Aproximar, aterrar, desligar o terra e só então afastar o bastão`),
    ],
    [
      ex(r`Razão entre força elétrica e gravitacional entre dois prótons.`, r`$\frac{ke^2}{Gm^2}$.`, [r`$\frac{9\times10^9\cdot2{,}56\times10^{-38}}{6{,}67\times10^{-11}\cdot(1{,}67\times10^{-27})^2}$.`], r`$\approx1{,}2\times10^{36}$`),
      ex(r`Duas bolinhas de $1$ g penduradas por fios de $50$ cm no mesmo ponto, com mesma carga, ficam a $10$ cm. Carga ($g=10$)?`, r`$\tan\theta=\frac{F}{mg}$, $\tan\theta\approx\frac{0{,}05}{0{,}5}$.`, [r`$F=10^{-3}\cdot10\cdot0{,}1=10^{-3}$ N.`, r`$q=0{,}1\sqrt{\frac{10^{-3}}{9\times10^9}}$.`], r`$\approx33$ nC`),
      ex(r`Cargas $q$ nos quatro cantos de um quadrado de lado $a$. Força numa delas?`, r`Duas a $a$ e uma a $a\sqrt2$.`, [r`$\frac{kq^2}{a^2}\left(\sqrt2+\frac12\right)$.`], r`$\frac{kq^2}{a^2}(\sqrt2+\tfrac12)\approx1{,}91\frac{kq^2}{a^2}$, para fora`),
      ex(r`$+q$ em $x=0$ e $-q$ em $x=d$. Onde uma carga de prova sente força nula?`, r`Entre elas, as forças se somam.`, [r`Fora delas, a mais perto domina sempre, e com cargas iguais em módulo nunca se anulam.`], r`Em nenhum ponto (exceto no infinito)`),
      ex(r`Uma moeda de cobre tem $\sim2\times10^{23}$ átomos com $29$ elétrons cada. Que fração dos elétrons tirar para dar $1\,\mu$C?`, r`$n=6{,}25\times10^{12}$.`, [r`$\frac{6{,}25\times10^{12}}{5{,}8\times10^{24}}$.`], r`$\approx10^{-12}$`),
    ],
    [
      ex(r`Carga $Q$ dividida em $q$ e $Q-q$. Que $q$ maximiza a repulsão a uma distância fixa?`, r`Maximize $q(Q-q)$.`, [r`Derivada: $Q-2q=0$.`], r`$q=Q/2$`),
      ex(r`Carga $q$ de massa $m$ oscila no eixo de um anel de carga $Q$ (sinal oposto) e raio $R$. Período para pequenas oscilações?`, r`$F\approx-\frac{kQq}{R^3}z$.`, [r`$\omega^2=\frac{kQq}{mR^3}$.`], r`$T=2\pi\sqrt{\frac{mR^3}{kQq}}$`),
      ex(r`Por que um pente eletrizado atrai papel neutro?`, r`Polarização.`, [r`O pente polariza o papel: cargas opostas ficam mais perto e a atração vence a repulsão.`], r`Por indução (polarização); a carga oposta fica mais próxima`),
      ex(r`Duas cargas positivas $q$ em $(\pm a,0)$. Força numa carga $Q$ em $(0,y)$; onde é máxima?`, r`$F_y=\frac{2kqQy}{(a^2+y^2)^{3/2}}$.`, [r`Derive: $a^2+y^2-3y^2=0$.`], r`Em $y=a/\sqrt2$`),
      ex(r`Teorema de Earnshaw: uma carga pode ficar em equilíbrio estável só com forças eletrostáticas?`, r`Lei de Gauss em torno do ponto.`, [r`Equilíbrio estável exigiria campo apontando para dentro em todas as direções, o que daria fluxo líquido sem carga dentro.`], r`Não`),
    ],
  ],
  moreTopics: [],
};

export const f3CampoPontual: Lesson = {
  slug: "campo-eletrico-e-cargas-pontuais",
  title: "Campo Elétrico e Cargas Pontuais",
  summary: "Campo elétrico, linhas de campo, campo de cargas pontuais e de dipolos, movimento de cargas em campos.",
  goals: [
    "Calcular o campo de cargas pontuais por superposição",
    "Desenhar e interpretar linhas de campo",
    "Resolver o movimento de cargas em campo uniforme",
  ],
  sections: [
    {
      id: "campo",
      title: "Campo elétrico",
      blocks: [
        {
          type: "formula",
          title: "Definição e carga pontual",
          text: r`$$\vec E=\frac{\vec F}{q_0},\qquad E=k\frac{|q|}{r^2}$$ Aponta para fora da carga positiva e para dentro da negativa.`,
        },
        {
          type: "list",
          items: [
            r`Linhas de campo saem das positivas e chegam nas negativas; nunca se cruzam; mais juntas onde o campo é mais forte.`,
            r`**Dipolo** ($\vec p=q\vec d$): num campo uniforme sofre torque $\vec\tau=\vec p\times\vec E$ e tem $U=-\vec p\cdot\vec E$.`,
            r`Carga em campo uniforme: $\vec a=\frac{q\vec E}{m}$, movimento igual ao de um projétil.`,
          ],
        },
        {
          type: "example",
          statement: r`Cargas $+2\,\mu$C em $x=0$ e $-2\,\mu$C em $x=2$ m. Campo em $x=1$ m?`,
          steps: [r`Cada uma dá $9\times10^9\cdot2\times10^{-6}=1{,}8\times10^4$ N/C.`, r`Ambas apontam para $+x$ (sai da positiva, entra na negativa).`],
          answer: r`$3{,}6\times10^4$ N/C para $+x$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Campo de $1\,\mu$C a $3$ m.`, r`$kq/r^2$.`, [r`$\frac{9\times10^3}{9}$.`], r`$1000$ N/C`),
      ex(r`Força num elétron num campo de $1000$ N/C.`, r`$eE$.`, [r`$1{,}6\times10^{-16}$.`], r`$1{,}6\times10^{-16}$ N, oposta ao campo`),
      ex(r`As linhas de campo podem se cruzar?`, r`Campo tem uma só direção em cada ponto.`, [r`Não.`], r`Não`),
      ex(r`Campo aponta para fora de cargas de qual sinal?`, r`Força numa carga de prova positiva.`, [r`Positivas.`], r`Positivas`),
      ex(r`Força de $0{,}02$ N numa carga de $4\,\mu$C. Campo?`, r`$F/q$.`, [r`$5000$.`], r`$5000$ N/C`),
    ],
    [
      ex(r`Aceleração de um elétron em $E=10^4$ N/C.`, r`$eE/m$.`, [r`$\frac{1{,}6\times10^{-15}}{9{,}11\times10^{-31}}$.`], r`$\approx1{,}76\times10^{15}$ m/s²`),
      ex(r`Duas cargas $+q$ iguais em $x=\pm a$. Campo na origem?`, r`Simetria.`, [r`Iguais e opostos.`], r`Zero`),
      ex(r`Campo no ponto $(0,a)$ para as mesmas cargas.`, r`Componentes $x$ se cancelam.`, [r`$2\frac{kq}{2a^2}\cdot\frac{1}{\sqrt2}$.`], r`$\frac{kq}{\sqrt2a^2}$ para $+y$`),
      ex(r`Gota de óleo de $10^{-14}$ kg em equilíbrio num campo vertical de $6{,}1\times10^4$ N/C ($g=9{,}8$). Quantos elétrons em excesso?`, r`$qE=mg$.`, [r`$q=1{,}6\times10^{-18}$ C.`], r`$10$ elétrons`),
      ex(r`Dipolo de $p=2\times10^{-9}$ C·m a $90°$ de $E=10^5$ N/C. Torque?`, r`$pE\sin\theta$.`, [r`$2\times10^{-4}$.`], r`$2\times10^{-4}$ N·m`),
    ],
    [
      ex(r`Elétron entra a $2\times10^6$ m/s perpendicular a um campo de $10^4$ N/C entre placas de $5$ cm. Desvio ao sair?`, r`$t=L/v$; $y=\frac12at^2$.`, [r`$t=2{,}5\times10^{-8}$ s; $a=1{,}76\times10^{15}$.`, r`$y=0{,}5\cdot1{,}76\times10^{15}\cdot6{,}25\times10^{-16}$.`], r`$\approx0{,}55$ m (bate na placa antes de sair)`),
      ex(r`Campo de um dipolo no eixo, longe ($x\gg d$).`, r`Diferença de dois campos.`, [r`$kq\left[\frac1{(x-d/2)^2}-\frac1{(x+d/2)^2}\right]\approx\frac{2kqd}{x^3}$.`], r`$E\approx\frac{2kp}{x^3}$`),
      ex(r`Energia para girar um dipolo de alinhado para oposto ao campo.`, r`$\Delta U=-pE\cos180°+pE\cos0°$.`, [r`$pE+pE$.`], r`$2pE$`),
      ex(r`Cargas $+q$ em $(0,0)$ e $-2q$ em $(d,0)$. Onde o campo se anula no eixo $x$?`, r`À esquerda da menor carga: $\frac{q}{x^2}=\frac{2q}{(x+d)^2}$.`, [r`$x+d=\sqrt2x$: $x=\frac{d}{\sqrt2-1}=2{,}41d$.`], r`Em $x\approx-2{,}41d$`),
      ex(r`Próton solto do repouso num campo de $500$ N/C. Velocidade após $2$ cm?`, r`$qEd=\frac12mv^2$.`, [r`$v^2=\frac{2\cdot1{,}6\times10^{-19}\cdot500\cdot0{,}02}{1{,}67\times10^{-27}}=1{,}92\times10^9$.`], r`$\approx4{,}4\times10^4$ m/s`),
    ],
    [
      ex(r`Dipolo num campo uniforme oscila em torno do alinhamento. Período para pequenas oscilações (momento de inércia $I$)?`, r`$\tau=-pE\theta$.`, [r`$I\ddot\theta=-pE\theta$.`], r`$T=2\pi\sqrt{I/(pE)}$`),
      ex(r`Força sobre um dipolo num campo não uniforme $E(x)$, alinhado com $x$.`, r`$F=p\frac{dE}{dx}$.`, [r`As duas cargas sentem campos ligeiramente diferentes.`], r`$F=p\,dE/dx$ (puxado para onde o campo é mais forte)`),
      ex(r`Carga de prova no centro de um hexágono com $+q$ em cinco vértices e nada no sexto. Campo no centro (lado $a$)?`, r`Complete com o sexto e subtraia.`, [r`Seis cargas: zero. Sem a sexta: o campo dela com sinal trocado.`], r`$kq/a^2$, apontando para o vértice vazio`),
      ex(r`Elétron lançado a $45°$ contra um campo uniforme vertical (como um projétil). Alcance máximo para $v_0$ e $E$?`, r`Aceleração $eE/m$.`, [r`$R=\frac{v_0^2}{a}$ com $a=\frac{eE}m$.`], r`$R=mv_0^2/(eE)$`),
      ex(r`Quadrupolo: $+q$ em $\pm d$ e $-2q$ na origem. Como cai o campo no eixo longe?`, r`Monopolo e dipolo se anulam.`, [r`Expandindo, o primeiro termo não nulo é $\propto\frac{1}{x^4}$.`], r`$E\propto1/x^4$`),
    ],
  ],
  moreTopics: [],
};

export const f3CampoExtensos: Lesson = {
  slug: "campo-eletrico-e-corpos-extensos",
  title: "Campo Elétrico e Corpos Extensos",
  summary: "Distribuições contínuas de carga: fio, anel, disco e plano infinito.",
  goals: [
    "Escrever dq para distribuições linear, superficial e volumétrica",
    "Integrar o campo de fio, anel e disco",
    "Usar simetria para cancelar componentes",
  ],
  sections: [
    {
      id: "integrais",
      title: "Campo por integração",
      blocks: [
        {
          type: "formula",
          title: "Distribuição contínua",
          text: r`$$d\vec E=k\frac{dq}{r^2}\hat r,\qquad dq=\lambda\,dl=\sigma\,dA=\rho\,dV$$ Antes de integrar, use simetria para descobrir quais componentes se cancelam.`,
        },
        {
          type: "list",
          items: [
            r`**Anel** (raio $R$, carga $Q$) no eixo: $E=\frac{kQz}{(z^2+R^2)^{3/2}}$.`,
            r`**Fio infinito:** $E=\frac{2k\lambda}{r}=\frac{\lambda}{2\pi\varepsilon_0r}$.`,
            r`**Disco** no eixo: $E=\frac{\sigma}{2\varepsilon_0}\left(1-\frac{z}{\sqrt{z^2+R^2}}\right)$.`,
            r`**Plano infinito:** $E=\frac{\sigma}{2\varepsilon_0}$, uniforme.`,
          ],
        },
        {
          type: "example",
          statement: r`Barra de comprimento $L$ e carga $Q$ uniforme no eixo $x$ de $0$ a $L$. Campo no ponto $x=L+a$?`,
          steps: [r`$dE=\frac{k\lambda\,dx}{(L+a-x)^2}$.`, r`$E=k\lambda\left[\frac{1}{a}-\frac{1}{L+a}\right]=\frac{kQ}{a(L+a)}$.`],
          answer: r`$E=\frac{kQ}{a(L+a)}$ ao longo de $+x$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Fio de $2$ m com $4\,\mu$C uniformes. Densidade linear?`, r`$Q/L$.`, [r`$2\,\mu$C/m.`], r`$2\,\mu$C/m`),
      ex(r`Campo de um fio infinito com $\lambda=1\,\mu$C/m a $1$ m.`, r`$2k\lambda/r$.`, [r`$2\cdot9\times10^3$.`], r`$1{,}8\times10^4$ N/C`),
      ex(r`Campo no centro de um anel uniformemente carregado.`, r`Simetria.`, [r`Contribuições opostas se cancelam.`], r`Zero`),
      ex(r`Plano infinito com $\sigma=8{,}85\times10^{-12}$ C/m². Campo?`, r`$\sigma/2\varepsilon_0$.`, [r`$\frac12$.`], r`$0{,}5$ N/C`),
      ex(r`Longe de um anel ($z\gg R$), o campo se parece com o de quê?`, r`$z^2+R^2\approx z^2$.`, [r`$\frac{kQ}{z^2}$.`], r`Uma carga pontual`),
    ],
    [
      ex(r`Anel de $R=0{,}1$ m e $Q=10$ nC. Campo no eixo a $z=0{,}1$ m.`, r`$\frac{kQz}{(z^2+R^2)^{3/2}}$.`, [r`$\frac{90\cdot0{,}1}{(0{,}02)^{3/2}}=\frac{9}{2{,}83\times10^{-3}}$.`], r`$\approx3{,}2\times10^3$ N/C`),
      ex(r`Em que $z$ o campo do anel é máximo?`, r`Derive.`, [r`$R^2-2z^2=0$.`], r`$z=R/\sqrt2$`),
      ex(r`Dois planos paralelos com $+\sigma$ e $-\sigma$. Campo entre eles e fora?`, r`Some os de cada plano.`, [r`Entre: $\frac\sigma{\varepsilon_0}$; fora: zero.`], r`$\sigma/\varepsilon_0$ entre e zero fora`),
      ex(r`Disco de raio $R$ muito perto ($z\ll R$): campo?`, r`$\frac{z}{\sqrt{z^2+R^2}}\to0$.`, [r`$\frac{\sigma}{2\varepsilon_0}$.`], r`$\sigma/(2\varepsilon_0)$, como o plano infinito`),
      ex(r`Escreva $dq$ para uma esfera com $\rho(r)=\rho_0\frac rR$ em cascas.`, r`Casca de raio $r$ e espessura $dr$.`, [r`$dq=\rho_0\frac rR4\pi r^2dr$.`], r`$dq=\frac{4\pi\rho_0}{R}r^3dr$`),
    ],
    [
      ex(r`Fio finito de $-a$ a $a$ no eixo $x$; campo no ponto $(0,y)$.`, r`Componente $y$: $\int\frac{k\lambda y\,dx}{(x^2+y^2)^{3/2}}$.`, [r`$\frac{k\lambda}{y}\frac{2a}{\sqrt{a^2+y^2}}$.`], r`$E=\frac{2k\lambda a}{y\sqrt{a^2+y^2}}$`),
      ex(r`Mostre que o fio finito tende ao infinito quando $a\to\infty$.`, r`Limite.`, [r`$\frac{2a}{\sqrt{a^2+y^2}}\to2$.`], r`$E\to2k\lambda/y$`),
      ex(r`Semianel de raio $R$ com carga $Q$. Campo no centro.`, r`Só a componente de simetria sobra.`, [r`$\lambda=\frac{Q}{\pi R}$; $E=\int_0^\pi\frac{k\lambda R\,d\theta}{R^2}\sin\theta=\frac{2k\lambda}{R}$.`], r`$E=\frac{2kQ}{\pi R^2}$`),
      ex(r`Disco com $\sigma=1\,\mu$C/m² e $R=0{,}2$ m. Campo a $0{,}2$ m no eixo.`, r`$\frac{\sigma}{2\varepsilon_0}(1-\frac{1}{\sqrt2})$.`, [r`$\frac{10^{-6}}{1{,}77\times10^{-11}}\cdot0{,}293$.`], r`$\approx1{,}66\times10^4$ N/C`),
      ex(r`Barra de comprimento $L$ e carga $Q$. Campo no ponto a $d$ do centro, na mediatriz.`, r`Fio finito com $a=L/2$.`, [r`$E=\frac{2k\lambda(L/2)}{d\sqrt{L^2/4+d^2}}$.`], r`$E=\frac{kQ}{d\sqrt{d^2+L^2/4}}$`),
    ],
    [
      ex(r`Deduza o campo do disco integrando anéis.`, r`Anel de raio $r$: $dq=\sigma2\pi r\,dr$.`, [r`$dE=\frac{kz\sigma2\pi r\,dr}{(z^2+r^2)^{3/2}}$.`, r`$\int_0^R=\pi k\sigma z\cdot\left[\frac{2}{z}-\frac{2}{\sqrt{z^2+R^2}}\right]$.`], r`$E=\frac{\sigma}{2\varepsilon_0}\left(1-\frac{z}{\sqrt{z^2+R^2}}\right)$`),
      ex(r`Plano infinito com um furo circular de raio $R$. Campo no eixo a $z$.`, r`Plano menos disco.`, [r`$\frac{\sigma}{2\varepsilon_0}-\frac{\sigma}{2\varepsilon_0}\left(1-\frac{z}{\sqrt{z^2+R^2}}\right)$.`], r`$E=\frac{\sigma}{2\varepsilon_0}\frac{z}{\sqrt{z^2+R^2}}$`),
      ex(r`Fio semi-infinito (de $0$ a $\infty$ no eixo $x$). Campo no ponto $(0,y)$: componentes.`, r`Integre de $0$ a $\infty$.`, [r`$E_y=\frac{k\lambda}{y}$; $E_x=-\frac{k\lambda}{y}$.`], r`$|E_x|=|E_y|=k\lambda/y$: o campo faz $45°$ com o fio`),
      ex(r`Casca hemisférica de raio $R$ com $\sigma$. Campo no centro.`, r`Anéis a ângulo $\theta$.`, [r`$dE=k\frac{\sigma2\pi R^2\sin\theta\,d\theta}{R^2}\cos\theta$.`, r`$\int_0^{\pi/2}\sin\theta\cos\theta\,d\theta=\frac12$.`], r`$E=\frac{\sigma}{4\varepsilon_0}$`),
      ex(r`Por que o campo de um plano infinito não diminui com a distância?`, r`Quanto do plano "contribui" muda com $z$.`, [r`Ao se afastar, cada carga contribui menos, mas uma área maior contribui com componente perpendicular relevante; os efeitos se compensam exatamente.`], r`A perda com a distância é compensada pela área que contribui`),
    ],
  ],
  moreTopics: [],
};

export const f3Gauss: Lesson = {
  slug: "lei-de-gauss",
  title: "Lei de Gauss",
  summary: "Fluxo elétrico, lei de Gauss e aplicações com simetria esférica, cilíndrica e plana; condutores em equilíbrio.",
  goals: [
    "Calcular fluxo elétrico",
    "Escolher superfícies gaussianas adequadas",
    "Achar campos de esferas, cilindros e planos",
    "Aplicar Gauss a condutores",
  ],
  sections: [
    {
      id: "gauss",
      title: "Lei de Gauss",
      blocks: [
        {
          type: "formula",
          title: "Fluxo e lei de Gauss",
          text: r`$$\Phi_E=\oint\vec E\cdot d\vec A=\frac{Q_{int}}{\varepsilon_0}$$ Só a carga **dentro** da superfície fechada importa para o fluxo.`,
        },
        {
          type: "list",
          items: [
            r`**Esfera** carregada (fora): $E=\frac{kQ}{r^2}$, como se a carga estivesse no centro.`,
            r`**Esfera maciça uniforme** (dentro): $E=\frac{kQr}{R^3}$.`,
            r`**Casca esférica** (dentro): $E=0$.`,
            r`**Cilindro/fio** longo: $E=\frac{\lambda}{2\pi\varepsilon_0r}$.`,
          ],
        },
        {
          type: "text",
          text: r`**Condutor em equilíbrio:** $E=0$ dentro do material; toda carga em excesso fica na superfície; o campo logo fora é perpendicular e vale $\frac{\sigma}{\varepsilon_0}$. Uma cavidade sem carga dentro de um condutor tem campo nulo (gaiola de Faraday).`,
        },
        {
          type: "example",
          statement: r`Esfera maciça isolante de raio $R=10$ cm com $Q=1\,\mu$C uniforme. Campo a $5$ cm e a $20$ cm do centro.`,
          steps: [r`Dentro: $\frac{kQr}{R^3}=\frac{9\times10^3\cdot0{,}05}{10^{-3}}=4{,}5\times10^5$ N/C.`, r`Fora: $\frac{9\times10^3}{0{,}04}=2{,}25\times10^5$ N/C.`],
          answer: r`$4{,}5\times10^5$ N/C e $2{,}25\times10^5$ N/C`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Fluxo através de uma superfície fechada com $8{,}85\times10^{-12}$ C dentro.`, r`$Q/\varepsilon_0$.`, [r`$1$.`], r`$1$ N·m²/C`),
      ex(r`Fluxo por uma superfície fechada sem carga dentro (mas com cargas fora).`, r`Só a interna conta.`, [r`Zero.`], r`Zero`),
      ex(r`Campo dentro de uma casca esférica carregada.`, r`Gaussiana interna sem carga.`, [r`Zero.`], r`Zero`),
      ex(r`Onde fica a carga em excesso de um condutor em equilíbrio?`, r`$E=0$ dentro.`, [r`Na superfície.`], r`Na superfície`),
      ex(r`Campo uniforme de $100$ N/C perpendicular a uma área de $2$ m². Fluxo?`, r`$EA$.`, [r`$200$.`], r`$200$ N·m²/C`),
    ],
    [
      ex(r`Mesmo campo fazendo $60°$ com a normal.`, r`$EA\cos\theta$.`, [r`$100$.`], r`$100$ N·m²/C`),
      ex(r`Carga $q$ no centro de um cubo. Fluxo por uma face?`, r`Seis faces iguais.`, [r`$\frac{q}{6\varepsilon_0}$.`], r`$q/(6\varepsilon_0)$`),
      ex(r`Cilindro longo com $\lambda=2\,\mu$C/m. Campo a $0{,}5$ m.`, r`$\frac{2k\lambda}{r}$.`, [r`$\frac{36\times10^3}{0{,}5}$.`], r`$7{,}2\times10^4$ N/C`),
      ex(r`Campo logo fora de um condutor com $\sigma=8{,}85$ nC/m².`, r`$\sigma/\varepsilon_0$.`, [r`$1000$.`], r`$1000$ N/C`),
      ex(r`Esfera maciça uniforme: em que raio interno o campo é metade do campo na superfície?`, r`$E\propto r$ dentro.`, [r`$r=R/2$.`], r`$r=R/2$`),
    ],
    [
      ex(r`Casca condutora (raios $a<b$) sem carga líquida com $+q$ no centro. Cargas nas superfícies?`, r`$E=0$ no metal.`, [r`Interna: $-q$; externa: $+q$.`], r`$-q$ na interna e $+q$ na externa`),
      ex(r`Cilindro maciço de raio $R$ com $\rho$ uniforme. Campo dentro.`, r`Gaussiana cilíndrica de raio $r$.`, [r`$E\cdot2\pi rL=\frac{\rho\pi r^2L}{\varepsilon_0}$.`], r`$E=\frac{\rho r}{2\varepsilon_0}$`),
      ex(r`Placa isolante infinita de espessura $d$ com $\rho$ uniforme. Campo dentro, a $x$ do plano central.`, r`Gaussiana simétrica.`, [r`$2EA=\frac{\rho2xA}{\varepsilon_0}$.`], r`$E=\frac{\rho x}{\varepsilon_0}$`),
      ex(r`Esfera com $\rho=\rho_0\frac{r}{R}$. Campo dentro.`, r`$Q_{int}=\int_0^r\rho_0\frac{r'}{R}4\pi r'^2dr'$.`, [r`$Q_{int}=\frac{\pi\rho_0r^4}{R}$; $E4\pi r^2=\frac{Q_{int}}{\varepsilon_0}$.`], r`$E=\frac{\rho_0r^2}{4\varepsilon_0R}$`),
      ex(r`Campo da Terra perto da superfície é $\sim150$ N/C para baixo. Carga da Terra ($R=6{,}4\times10^6$ m)?`, r`$E=\frac{kQ}{R^2}$.`, [r`$Q=\frac{150\cdot4{,}1\times10^{13}}{9\times10^9}$.`], r`$\approx-6{,}8\times10^5$ C`),
    ],
    [
      ex(r`Esfera com cavidade esférica descentrada (carga $\rho$ uniforme fora da cavidade). Mostre que o campo na cavidade é uniforme.`, r`Esfera cheia menos esfera da cavidade.`, [r`$\vec E=\frac{\rho}{3\varepsilon_0}\vec r-\frac{\rho}{3\varepsilon_0}(\vec r-\vec a)$.`], r`$\vec E=\frac{\rho\vec a}{3\varepsilon_0}$, uniforme`),
      ex(r`Por que dentro de um carro você fica protegido de raios?`, r`Gaiola de Faraday.`, [r`A carga corre pela lataria (condutor) e o campo dentro fica praticamente nulo.`], r`A lataria age como gaiola de Faraday`),
      ex(r`Mostre a lei de Gauss para uma carga pontual no centro de uma esfera.`, r`$E$ constante e radial.`, [r`$\oint E\,dA=\frac{kq}{r^2}4\pi r^2=\frac{q}{\varepsilon_0}$.`], r`$\Phi=q/\varepsilon_0$, independente do raio`),
      ex(r`Coaxial: fio interno com $+\lambda$ e cilindro externo com $-\lambda$. Campo entre e fora.`, r`Gaussiana cilíndrica.`, [r`Entre: só $+\lambda$ dentro; fora: carga total zero.`], r`$\frac{\lambda}{2\pi\varepsilon_0r}$ entre e zero fora`),
      ex(r`Lei de Gauss na forma diferencial: $\nabla\cdot\vec E=\frac{\rho}{\varepsilon_0}$. Ache $\rho$ para $\vec E=ax\hat i$.`, r`Divergente.`, [r`$\nabla\cdot\vec E=a$.`], r`$\rho=\varepsilon_0a$ (uniforme)`),
    ],
  ],
  moreTopics: [],
};

export const f3Potencial: Lesson = {
  slug: "potencial-eletrico",
  title: "Potencial Elétrico",
  summary: "Energia potencial elétrica, potencial de cargas e distribuições, superfícies equipotenciais e relação entre E e V.",
  goals: [
    "Calcular energia potencial e potencial elétrico",
    "Somar potenciais (escalares) de várias cargas",
    "Obter E a partir de V e V a partir de E",
  ],
  sections: [
    {
      id: "potencial",
      title: "Potencial",
      blocks: [
        {
          type: "formula",
          title: "Energia e potencial",
          text: r`$$U=k\frac{q_1q_2}{r},\qquad V=\frac{U}{q_0},\qquad V_{pontual}=k\frac qr$$ Potencial é escalar: some com sinal, sem vetores. Unidade: volt ($1$ V $=1$ J/C).`,
        },
        {
          type: "formula",
          title: "Relação com o campo",
          text: r`$$V_B-V_A=-\int_A^B\vec E\cdot d\vec l,\qquad \vec E=-\nabla V,\qquad \text{campo uniforme: }\Delta V=-Ed$$ O campo aponta para onde $V$ diminui e é perpendicular às equipotenciais.`,
        },
        {
          type: "text",
          text: r`Um condutor em equilíbrio é **equipotencial**. Energia ganha por uma carga acelerada: $\Delta K=-q\Delta V$. Um elétron-volt: $1$ eV $=1{,}6\times10^{-19}$ J.`,
        },
        {
          type: "example",
          statement: r`$+3$ nC em $(0,0)$ e $-3$ nC em $(4,0)$ m. Potencial em $(0,3)$ m.`,
          steps: [r`Distâncias: $3$ m e $5$ m.`, r`$V=9\times10^9\cdot3\times10^{-9}\left(\frac13-\frac15\right)=27\cdot\frac{2}{15}$.`],
          answer: r`$3{,}6$ V`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Potencial a $0{,}3$ m de $1$ nC.`, r`$kq/r$.`, [r`$\frac{9}{0{,}3}$.`], r`$30$ V`),
      ex(r`Energia de $2\,\mu$C num ponto a $100$ V.`, r`$qV$.`, [r`$2\times10^{-4}$.`], r`$2\times10^{-4}$ J`),
      ex(r`Campo uniforme de $500$ V/m: diferença de potencial em $4$ cm ao longo do campo.`, r`$Ed$.`, [r`$20$.`], r`$20$ V (cai no sentido do campo)`),
      ex(r`Potencial é escalar ou vetor?`, r`Energia por carga.`, [r`Escalar.`], r`Escalar`),
      ex(r`Elétron acelerado por $100$ V. Energia ganha?`, r`$eV$.`, [r`$100$ eV.`], r`$100$ eV $=1{,}6\times10^{-17}$ J`),
    ],
    [
      ex(r`Velocidade do elétron acelerado por $100$ V a partir do repouso.`, r`$\frac12mv^2=eV$.`, [r`$v=\sqrt{\frac{2\cdot1{,}6\times10^{-17}}{9{,}11\times10^{-31}}}$.`], r`$\approx5{,}9\times10^6$ m/s`),
      ex(r`Energia potencial de duas cargas de $+1\,\mu$C a $1$ cm.`, r`$kq^2/r$.`, [r`$\frac{9\times10^{-3}}{0{,}01}$.`], r`$0{,}9$ J`),
      ex(r`Potencial no centro de um quadrado de lado $a$ com $+q$ nos quatro cantos.`, r`Distância $a/\sqrt2$.`, [r`$4\frac{kq\sqrt2}{a}$.`], r`$\frac{4\sqrt2\,kq}{a}$`),
      ex(r`Mesmo quadrado com $+q,-q,+q,-q$ alternados. Potencial e campo no centro?`, r`Some e use simetria.`, [r`Potenciais se cancelam; campos também.`], r`$V=0$ e $E=0$`),
      ex(r`$V=3x^2-2y$ (SI). Campo em $(1,1)$.`, r`$-\nabla V$.`, [r`$-(6x\hat i-2\hat j)$.`], r`$-6\hat i+2\hat j$ V/m`),
    ],
    [
      ex(r`Trabalho para montar três cargas de $1\,\mu$C nos vértices de um triângulo equilátero de $0{,}1$ m.`, r`Soma dos três pares.`, [r`$3\cdot\frac{9\times10^{-3}}{0{,}1}$.`], r`$0{,}27$ J`),
      ex(r`Potencial no eixo de um anel ($Q$, $R$) a uma distância $z$.`, r`Todos os pontos à mesma distância.`, [r`$\frac{kQ}{\sqrt{z^2+R^2}}$.`], r`$V=\frac{kQ}{\sqrt{z^2+R^2}}$`),
      ex(r`Derive o potencial do anel para achar o campo.`, r`$E_z=-\frac{dV}{dz}$.`, [r`$kQz(z^2+R^2)^{-3/2}$.`], r`$E=\frac{kQz}{(z^2+R^2)^{3/2}}$`),
      ex(r`Esfera condutora de $R=10$ cm a $9000$ V. Carga?`, r`$V=kQ/R$.`, [r`$Q=\frac{900}{9\times10^9}$.`], r`$100$ nC`),
      ex(r`Duas esferas condutoras ($R$ e $2R$) longe uma da outra são ligadas por fio com carga total $Q$. Carga em cada?`, r`Mesmo potencial: $\frac{q_1}{R}=\frac{q_2}{2R}$.`, [r`$q_2=2q_1$; $q_1+q_2=Q$.`], r`$Q/3$ na menor e $2Q/3$ na maior`),
    ],
    [
      ex(r`No caso anterior, compare as densidades superficiais.`, r`$\sigma=\frac{q}{4\pi R^2}$.`, [r`$\sigma_1\propto\frac{1}{R^2}$, $\sigma_2\propto\frac{2}{4R^2}$.`], r`$\sigma_1=2\sigma_2$: pontas finas concentram carga (para-raios)`),
      ex(r`Potencial de uma esfera maciça uniforme dentro dela ($r<R$).`, r`Integre o campo de fora para dentro.`, [r`$V(r)=\frac{kQ}{R}+\int_r^R\frac{kQr'}{R^3}dr'$.`], r`$V=\frac{kQ}{2R^3}(3R^2-r^2)$`),
      ex(r`Potencial de um fio infinito: por que não dá para pôr $V=0$ no infinito?`, r`$\int\frac{dr}{r}$ diverge.`, [r`$V(r)=-2k\lambda\ln r+C$ diverge em $r\to\infty$.`], r`O logaritmo diverge; escolhe-se outra referência`),
      ex(r`Energia armazenada numa esfera condutora de carga $Q$ e raio $R$.`, r`$U=\frac12QV$.`, [r`$\frac12Q\frac{kQ}{R}$.`], r`$U=\frac{kQ^2}{2R}$`),
      ex(r`Potencial de um dipolo longe: mostre que $V=\frac{kp\cos\theta}{r^2}$.`, r`$r_\pm\approx r\mp\frac d2\cos\theta$.`, [r`$kq\left(\frac1{r_+}-\frac1{r_-}\right)\approx\frac{kqd\cos\theta}{r^2}$.`], r`$V=kp\cos\theta/r^2$`),
    ],
  ],
  moreTopics: [],
};

export const f3Capacitores: Lesson = {
  slug: "capacitores",
  title: "Capacitores",
  summary: "Capacitância, capacitor de placas paralelas, associações, energia armazenada e dielétricos.",
  goals: [
    "Calcular capacitâncias de geometrias simples",
    "Associar capacitores em série e paralelo",
    "Calcular energia armazenada e o efeito de dielétricos",
  ],
  sections: [
    {
      id: "capacitancia",
      title: "Capacitância e energia",
      blocks: [
        {
          type: "formula",
          title: "Capacitância",
          text: r`$$C=\frac QV,\qquad C_{placas}=\frac{\varepsilon_0A}{d},\qquad C_{esfera}=4\pi\varepsilon_0R$$ Unidade: farad ($1$ F $=1$ C/V).`,
        },
        {
          type: "formula",
          title: "Associações",
          text: r`$$\text{paralelo: }C_{eq}=C_1+C_2,\qquad \text{série: }\frac1{C_{eq}}=\frac1{C_1}+\frac1{C_2}$$ Em paralelo, mesma tensão; em série, mesma carga.`,
        },
        {
          type: "formula",
          title: "Energia e dielétrico",
          text: r`$$U=\frac12CV^2=\frac{Q^2}{2C},\qquad u=\frac12\varepsilon_0E^2,\qquad C=\kappa C_0$$ O dielétrico de constante $\kappa$ multiplica a capacitância.`,
        },
        {
          type: "example",
          statement: r`Placas de $0{,}01$ m² a $1$ mm, ligadas a $100$ V. Capacitância, carga e energia.`,
          steps: [r`$C=\frac{8{,}85\times10^{-12}\cdot0{,}01}{10^{-3}}=88{,}5$ pF.`, r`$Q=8{,}85$ nC; $U=\frac12\cdot88{,}5\times10^{-12}\cdot10^4$.`],
          answer: r`$C=88{,}5$ pF, $Q=8{,}85$ nC, $U\approx0{,}44\,\mu$J`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$10\,\mu$F a $12$ V. Carga?`, r`$CV$.`, [r`$120\,\mu$C.`], r`$120\,\mu$C`),
      ex(r`$4$ e $6\,\mu$F em paralelo.`, r`Some.`, [r`$10$.`], r`$10\,\mu$F`),
      ex(r`$3$ e $6\,\mu$F em série.`, r`Produto/soma.`, [r`$\frac{18}{9}$.`], r`$2\,\mu$F`),
      ex(r`Energia em $2\,\mu$F a $100$ V.`, r`$\frac12CV^2$.`, [r`$10^{-6}\cdot10^4$.`], r`$10$ mJ`),
      ex(r`Distância entre as placas dobra: capacitância?`, r`$1/d$.`, [r`Metade.`], r`Cai pela metade`),
    ],
    [
      ex(r`Capacitor com dielétrico $\kappa=4$: antes $5$ pF, depois?`, r`$\kappa C_0$.`, [r`$20$.`], r`$20$ pF`),
      ex(r`Capacitância da Terra como esfera ($R=6{,}4\times10^6$ m).`, r`$4\pi\varepsilon_0R$.`, [r`$\frac{6{,}4\times10^6}{9\times10^9}$.`], r`$\approx0{,}71$ mF`),
      ex(r`$2$, $3$ e $6\,\mu$F em série com $12$ V. Carga e tensão em cada?`, r`$C_{eq}=1\,\mu$F.`, [r`$Q=12\,\mu$C; $V=6$, $4$, $2$ V.`], r`$12\,\mu$C; $6$, $4$ e $2$ V`),
      ex(r`Área de placas a $1$ mm para $1$ F.`, r`$A=\frac{Cd}{\varepsilon_0}$.`, [r`$\frac{10^{-3}}{8{,}85\times10^{-12}}$.`], r`$\approx1{,}1\times10^8$ m² (um quadrado de $10$ km de lado)`),
      ex(r`Densidade de energia num campo de $10^6$ V/m no ar.`, r`$\frac12\varepsilon_0E^2$.`, [r`$0{,}5\cdot8{,}85\times10^{-12}\cdot10^{12}$.`], r`$\approx4{,}4$ J/m³`),
    ],
    [
      ex(r`Capacitor carregado e desligado da bateria; as placas são afastadas ao dobro. O que acontece com $Q$, $V$ e $U$?`, r`$Q$ fica.`, [r`$C$ cai à metade; $V$ dobra; $U=\frac{Q^2}{2C}$ dobra.`], r`$Q$ igual, $V$ e $U$ dobram (o trabalho de afastar vira energia)`),
      ex(r`Mesmo afastamento, mas ligado à bateria.`, r`$V$ fica.`, [r`$C$ cai à metade; $Q$ cai à metade; $U$ cai à metade.`], r`$V$ igual; $Q$ e $U$ caem à metade`),
      ex(r`$C_1=2\,\mu$F carregado a $100$ V é ligado a $C_2=3\,\mu$F descarregado. Tensão final e energia perdida?`, r`Carga conserva.`, [r`$V=\frac{200}{5}=40$ V.`, r`$U_i=10$ mJ; $U_f=\frac12\cdot5\times10^{-6}\cdot1600=4$ mJ.`], r`$40$ V; perde $6$ mJ`),
      ex(r`Capacitor esférico de raios $a$ e $b$.`, r`$V=kQ\left(\frac1a-\frac1b\right)$.`, [r`$C=\frac{Q}{V}$.`], r`$C=4\pi\varepsilon_0\frac{ab}{b-a}$`),
      ex(r`Capacitor cilíndrico (coaxial) de comprimento $L$, raios $a$ e $b$.`, r`$V=\frac{\lambda}{2\pi\varepsilon_0}\ln\frac ba$.`, [r`$C=\frac{\lambda L}{V}$.`], r`$C=\frac{2\pi\varepsilon_0L}{\ln(b/a)}$`),
    ],
    [
      ex(r`Placa metálica de espessura $t$ inserida no meio de um capacitor de placas a $d$. Nova capacitância?`, r`Dois capacitores em série com espaços somando $d-t$.`, [r`$C=\frac{\varepsilon_0A}{d-t}$.`], r`$\frac{\varepsilon_0A}{d-t}$ (independe da posição)`),
      ex(r`Dielétrico $\kappa$ ocupando metade da área das placas. Capacitância?`, r`Dois em paralelo.`, [r`$\frac{\varepsilon_0A}{2d}(1+\kappa)$.`], r`$C=C_0\frac{1+\kappa}{2}$`),
      ex(r`Dielétrico $\kappa$ ocupando metade da distância entre as placas.`, r`Dois em série.`, [r`$\frac{1}{C}=\frac{d/2}{\varepsilon_0A}+\frac{d/2}{\kappa\varepsilon_0A}$.`], r`$C=C_0\frac{2\kappa}{1+\kappa}$`),
      ex(r`Força entre as placas de um capacitor com carga $Q$ e área $A$.`, r`$F=-\frac{dU}{dx}$ com $Q$ fixo.`, [r`$U=\frac{Q^2x}{2\varepsilon_0A}$.`], r`$F=\frac{Q^2}{2\varepsilon_0A}$ (atrativa)`),
      ex(r`Mostre que a energia de um capacitor de placas é $u\cdot$volume, com $u=\frac12\varepsilon_0E^2$.`, r`$U=\frac12CV^2$ com $V=Ed$.`, [r`$\frac12\frac{\varepsilon_0A}{d}E^2d^2=\frac12\varepsilon_0E^2(Ad)$.`], r`$U=\frac12\varepsilon_0E^2\cdot Ad$`),
    ],
  ],
  moreTopics: [],
};

export const f3Corrente: Lesson = {
  slug: "corrente-eletrica",
  title: "Corrente Elétrica",
  summary: "Corrente, densidade de corrente, velocidade de deriva e sentido convencional.",
  goals: [
    "Calcular corrente e carga transportada",
    "Relacionar corrente com a velocidade de deriva",
    "Usar a densidade de corrente",
  ],
  sections: [
    {
      id: "corrente",
      title: "Corrente",
      blocks: [
        {
          type: "formula",
          title: "Corrente e deriva",
          text: r`$$i=\frac{dq}{dt},\qquad J=\frac iA=nqv_d$$ $n$ é o número de portadores por volume e $v_d$ a velocidade de deriva. Unidade: ampère ($1$ A $=1$ C/s).`,
        },
        {
          type: "text",
          text: r`O **sentido convencional** da corrente é o de movimento das cargas positivas; nos metais, os elétrons andam ao contrário. A velocidade de deriva é minúscula (frações de mm/s), mas o sinal elétrico se propaga perto da velocidade da luz: os elétrons em todo o fio começam a se mover quase juntos.`,
        },
        {
          type: "example",
          statement: r`Fio de cobre de $1$ mm² com $2$ A ($n=8{,}5\times10^{28}$ m⁻³). Velocidade de deriva?`,
          steps: [r`$v_d=\frac{i}{nqA}=\frac{2}{8{,}5\times10^{28}\cdot1{,}6\times10^{-19}\cdot10^{-6}}$.`],
          answer: r`$\approx1{,}5\times10^{-4}$ m/s ($0{,}15$ mm/s)`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$30$ C passam em $10$ s. Corrente?`, r`$q/t$.`, [r`$3$.`], r`$3$ A`),
      ex(r`$2$ A durante $1$ min. Carga?`, r`$it$.`, [r`$120$.`], r`$120$ C`),
      ex(r`Quantos elétrons por segundo em $1$ A?`, r`$i/e$.`, [r`$6{,}25\times10^{18}$.`], r`$6{,}25\times10^{18}$`),
      ex(r`O sentido convencional é o do movimento de quê?`, r`Cargas positivas.`, [r`Positivas.`], r`Cargas positivas`),
      ex(r`$5$ A num fio de $2$ mm². Densidade de corrente?`, r`$i/A$.`, [r`$\frac{5}{2\times10^{-6}}$.`], r`$2{,}5\times10^6$ A/m²`),
    ],
    [
      ex(r`$q(t)=4t^2$ C. Corrente em $t=3$ s.`, r`Derive.`, [r`$8t$.`], r`$24$ A`),
      ex(r`Bateria de $50$ Ah: por quanto tempo fornece $5$ A?`, r`Ah/A.`, [r`$10$ h.`], r`$10$ h`),
      ex(r`Feixe de prótons de $1$ mA. Quantos prótons por segundo?`, r`$i/e$.`, [r`$\frac{10^{-3}}{1{,}6\times10^{-19}}$.`], r`$6{,}25\times10^{15}$`),
      ex(r`Mesma corrente num fio que afina pela metade do diâmetro. O que muda na velocidade de deriva?`, r`$A\propto d^2$.`, [r`Área cai a $\frac14$.`], r`Quadruplica`),
      ex(r`Quanto tempo um elétron leva para percorrer $1$ m de fio com $v_d=10^{-4}$ m/s?`, r`$L/v_d$.`, [r`$10^4$ s.`], r`$\approx2{,}8$ h`),
    ],
    [
      ex(r`$i(t)=2e^{-t}$ A. Carga total que passa de $0$ a $\infty$.`, r`Integre.`, [r`$\int_0^\infty2e^{-t}dt$.`], r`$2$ C`),
      ex(r`Densidade de corrente $J=J_0\frac rR$ num fio de raio $R$. Corrente total?`, r`$\int J\,2\pi r\,dr$.`, [r`$\frac{2\pi J_0}{R}\cdot\frac{R^3}{3}$.`], r`$i=\frac23\pi J_0R^2$`),
      ex(r`Anel com carga $Q$ girando a $\omega$. Corrente equivalente?`, r`Carga passa uma vez por volta.`, [r`$i=\frac{Q}{T}=\frac{Q\omega}{2\pi}$.`], r`$Q\omega/(2\pi)$`),
      ex(r`Elétron no átomo de Bohr ($v=2{,}2\times10^6$ m/s, $r=5{,}3\times10^{-11}$ m). Corrente equivalente?`, r`$\frac{ev}{2\pi r}$.`, [r`$\frac{1{,}6\times10^{-19}\cdot2{,}2\times10^6}{3{,}33\times10^{-10}}$.`], r`$\approx1{,}06$ mA`),
      ex(r`Por que a luz acende quase na hora, se os elétrons andam tão devagar?`, r`O campo se propaga.`, [r`O campo elétrico se estabelece em todo o fio quase à velocidade da luz; todos os elétrons começam a derivar ao mesmo tempo.`], r`O campo se propaga rápido e move os elétrons do fio todo`),
    ],
    [
      ex(r`Mostre que, em regime estacionário, a corrente é a mesma em todas as seções de um fio de espessura variável.`, r`Conservação da carga.`, [r`Se entrasse mais carga do que sai num trecho, a carga ali cresceria; em regime estacionário isso não acontece.`], r`Pela conservação da carga (equação da continuidade)`),
      ex(r`Equação da continuidade: $\nabla\cdot\vec J=-\frac{\partial\rho}{\partial t}$. O que significa?`, r`Balanço de carga.`, [r`O fluxo líquido de corrente saindo de um ponto é a taxa com que a carga ali diminui.`], r`A carga se conserva localmente`),
      ex(r`Tempo médio entre colisões no cobre ($\sigma=6\times10^7$ S/m, $n=8{,}5\times10^{28}$): $\tau=\frac{m\sigma}{ne^2}$.`, r`Substitua.`, [r`$\frac{9{,}11\times10^{-31}\cdot6\times10^7}{8{,}5\times10^{28}\cdot2{,}56\times10^{-38}}$.`], r`$\approx2{,}5\times10^{-14}$ s`),
      ex(r`Num feixe de elétrons de $10$ kV e $1$ mA, quantos elétrons há por metro de feixe?`, r`$n_L=\frac{i}{ev}$.`, [r`$v=\sqrt{2eV/m}=5{,}9\times10^7$ m/s.`, r`$\frac{10^{-3}}{1{,}6\times10^{-19}\cdot5{,}9\times10^7}$.`], r`$\approx1{,}06\times10^8$ por metro`),
      ex(r`Corrente num semicondutor com elétrons e lacunas: como se somam as contribuições?`, r`Cargas opostas, sentidos opostos.`, [r`Elétrons para um lado e lacunas para o outro produzem corrente no mesmo sentido: $J=e(n v_n+p v_p)$.`], r`Somam-se: $J=e(nv_n+pv_p)$`),
    ],
  ],
  moreTopics: [],
};

export const f3ResistenciaOhm: Lesson = {
  slug: "resistencia-e-lei-de-ohm",
  title: "Resistência e Lei de Ohm",
  summary: "Resistência, resistividade, lei de Ohm, associação de resistores e variação com a temperatura.",
  goals: [
    "Aplicar a lei de Ohm",
    "Calcular resistência pela resistividade",
    "Associar resistores em série e paralelo",
  ],
  sections: [
    {
      id: "ohm",
      title: "Resistência",
      blocks: [
        {
          type: "formula",
          title: "Lei de Ohm e resistividade",
          text: r`$$V=Ri,\qquad R=\rho\frac LA,\qquad \vec J=\sigma\vec E,\qquad \rho(T)=\rho_0[1+\alpha(T-T_0)]$$ Cobre: $\rho\approx1{,}7\times10^{-8}$ Ω·m. Componentes ôhmicos têm $R$ constante.`,
        },
        {
          type: "formula",
          title: "Associações",
          text: r`$$\text{série: }R_{eq}=R_1+R_2,\qquad \text{paralelo: }\frac1{R_{eq}}=\frac1{R_1}+\frac1{R_2}$$ Em série, mesma corrente; em paralelo, mesma tensão. O paralelo é sempre menor que o menor resistor.`,
        },
        {
          type: "example",
          statement: r`Resistores de $6$ Ω e $3$ Ω em paralelo, em série com $2$ Ω, numa fonte de $12$ V. Corrente total?`,
          steps: [r`Paralelo: $2$ Ω; total $4$ Ω.`, r`$i=12/4$.`],
          answer: r`$3$ A`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$12$ V num resistor de $4$ Ω. Corrente?`, r`$V/R$.`, [r`$3$.`], r`$3$ A`),
      ex(r`$10$ Ω e $20$ Ω em série.`, r`Some.`, [r`$30$.`], r`$30$ Ω`),
      ex(r`$10$ Ω e $10$ Ω em paralelo.`, r`Iguais: metade.`, [r`$5$.`], r`$5$ Ω`),
      ex(r`Fio com comprimento dobrado: resistência?`, r`$R\propto L$.`, [r`Dobra.`], r`Dobra`),
      ex(r`Fio com diâmetro dobrado: resistência?`, r`$R\propto1/d^2$.`, [r`$\frac14$.`], r`Cai para $1/4$`),
    ],
    [
      ex(r`Fio de cobre de $100$ m e $1$ mm².`, r`$\rho L/A$.`, [r`$\frac{1{,}7\times10^{-8}\cdot100}{10^{-6}}$.`], r`$1{,}7$ Ω`),
      ex(r`$3$, $6$ e $2$ Ω em paralelo.`, r`$\frac13+\frac16+\frac12=1$.`, [r`$1$.`], r`$1$ Ω`),
      ex(r`Filamento de tungstênio de $20$ Ω a $20$ °C ($\alpha=4{,}5\times10^{-3}$/°C). Resistência a $2020$ °C (aproximação linear)?`, r`$R_0(1+\alpha\Delta T)$.`, [r`$20(1+9)$.`], r`$\approx200$ Ω`),
      ex(r`Campo elétrico num fio de cobre com $J=10^6$ A/m².`, r`$E=\rho J$.`, [r`$1{,}7\times10^{-2}$.`], r`$0{,}017$ V/m`),
      ex(r`Divisor de tensão: $1$ kΩ e $2$ kΩ em série com $9$ V. Tensão no de $2$ kΩ?`, r`Proporção.`, [r`$9\cdot\frac23$.`], r`$6$ V`),
    ],
    [
      ex(r`Doze resistores de $R$ nas arestas de um cubo. Resistência entre vértices opostos.`, r`Simetria: $3$, $6$, $3$ caminhos.`, [r`$\frac R3+\frac R6+\frac R3$.`], r`$\frac56R$`),
      ex(r`Escada infinita de resistores $R$ (série) e $R$ (paralelo). Resistência de entrada?`, r`$R_{eq}=R+\frac{RR_{eq}}{R+R_{eq}}$.`, [r`$R_{eq}^2-RR_{eq}-R^2=0$.`], r`$R_{eq}=\frac{1+\sqrt5}{2}R\approx1{,}62R$`),
      ex(r`Fio de $10$ Ω é esticado até o dobro do comprimento (volume constante). Nova resistência?`, r`$L$ dobra, $A$ cai à metade.`, [r`$\times4$.`], r`$40$ Ω`),
      ex(r`Resistência entre as faces de um tronco de cone de raios $a$ e $b$ e comprimento $L$.`, r`Some discos: $\int\frac{\rho\,dx}{\pi r(x)^2}$.`, [r`$r$ linear em $x$: a integral dá $\frac{\rho L}{\pi ab}$.`], r`$R=\frac{\rho L}{\pi ab}$`),
      ex(r`Casca cilíndrica (raios $a$ e $b$, comprimento $L$) conduzindo radialmente. Resistência?`, r`$dR=\frac{\rho\,dr}{2\pi rL}$.`, [r`$\int_a^b$.`], r`$R=\frac{\rho}{2\pi L}\ln\frac ba$`),
    ],
    [
      ex(r`Ponte de Wheatstone equilibrada com $R_1=100$, $R_2=200$, $R_3=150$ Ω. Valor de $R_x$?`, r`$\frac{R_1}{R_2}=\frac{R_3}{R_x}$.`, [r`$R_x=150\cdot2$.`], r`$300$ Ω`),
      ex(r`Por que o paralelo é sempre menor que o menor resistor?`, r`Caminhos a mais.`, [r`Cada caminho extra deixa passar mais corrente com a mesma tensão.`], r`Cada ramo novo só acrescenta caminhos para a corrente`),
      ex(r`Resistor de carbono ($\alpha<0$): esquenta e a corrente aumenta ou diminui (mesma tensão)?`, r`$\alpha<0$: $R$ cai.`, [r`Corrente aumenta.`], r`Aumenta`),
      ex(r`Combine um fio de cobre e um de carbono em série para ter resistência que não varia com a temperatura. Razão das resistências?`, r`$R_1\alpha_1+R_2\alpha_2=0$.`, [r`$\alpha_{Cu}=3{,}9\times10^{-3}$, $\alpha_C=-5\times10^{-4}$.`], r`$R_C/R_{Cu}\approx7{,}8$`),
      ex(r`Modelo de Drude: por que a resistividade dos metais cresce com a temperatura?`, r`Colisões com a rede.`, [r`Mais vibração da rede, mais colisões, menor tempo entre elas: $\rho=\frac{m}{ne^2\tau}$ cresce.`], r`Mais colisões com a rede vibrando (menor $\tau$)`),
    ],
  ],
  moreTopics: [],
};

export const f3PotenciaFem: Lesson = {
  slug: "potencia-e-forca-eletromotriz",
  title: "Potência e Força Eletromotriz",
  summary: "Potência elétrica, efeito Joule, fem e resistência interna, leis de Kirchhoff e circuito RC.",
  goals: [
    "Calcular potência dissipada e fornecida",
    "Modelar fontes reais com resistência interna",
    "Aplicar as leis de Kirchhoff",
    "Resolver carga e descarga de capacitores",
  ],
  sections: [
    {
      id: "potencia",
      title: "Potência e fem",
      blocks: [
        {
          type: "formula",
          title: "Potência",
          text: r`$$P=Vi=Ri^2=\frac{V^2}{R}$$ Energia consumida: $E=Pt$ (em kWh na conta de luz).`,
        },
        {
          type: "formula",
          title: "Fonte real",
          text: r`$$V=\varepsilon-ri,\qquad i=\frac{\varepsilon}{R+r}$$ A potência na carga é máxima quando $R=r$.`,
        },
        {
          type: "list",
          items: [
            r`**Lei dos nós:** a soma das correntes que entram num nó é igual à das que saem.`,
            r`**Lei das malhas:** a soma das tensões numa malha fechada é zero.`,
          ],
        },
        {
          type: "formula",
          title: "Circuito RC",
          text: r`$$\text{carga: }q=C\varepsilon(1-e^{-t/RC}),\qquad \text{descarga: }q=Q_0e^{-t/RC},\qquad \tau=RC$$`,
        },
        {
          type: "example",
          statement: r`Bateria de $12$ V e $r=0{,}5$ Ω ligada a $5{,}5$ Ω. Corrente, tensão nos terminais e potência na carga.`,
          steps: [r`$i=\frac{12}{6}=2$ A.`, r`$V=12-1=11$ V; $P=11\cdot2$.`],
          answer: r`$2$ A, $11$ V e $22$ W`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Lâmpada de $60$ W em $120$ V. Corrente?`, r`$P/V$.`, [r`$0{,}5$.`], r`$0{,}5$ A`),
      ex(r`Resistência dessa lâmpada.`, r`$V^2/P$.`, [r`$\frac{14\,400}{60}$.`], r`$240$ Ω`),
      ex(r`Chuveiro de $5500$ W por $15$ min. Energia em kWh?`, r`$Pt$.`, [r`$5{,}5\cdot0{,}25$.`], r`$1{,}375$ kWh`),
      ex(r`Pilha de $1{,}5$ V com $r=0{,}5$ Ω em curto. Corrente?`, r`$\varepsilon/r$.`, [r`$3$.`], r`$3$ A`),
      ex(r`Constante de tempo de $10$ kΩ e $100\,\mu$F.`, r`$RC$.`, [r`$1$.`], r`$1$ s`),
    ],
    [
      ex(r`Duas lâmpadas de $60$ W/$120$ V em série em $120$ V. Potência de cada?`, r`Corrente cai à metade.`, [r`$P=Ri^2$ com $i/2$: $\frac14$.`], r`$15$ W cada`),
      ex(r`Fonte de $9$ V entrega $1$ A e a tensão nos terminais é $8{,}5$ V. Resistência interna?`, r`$\varepsilon-V=ri$.`, [r`$0{,}5$.`], r`$0{,}5$ Ω`),
      ex(r`Capacitor carregando: fração da carga final após $2\tau$.`, r`$1-e^{-2}$.`, [r`$1-0{,}135$.`], r`$\approx86{,}5\%$`),
      ex(r`Tempo para um capacitor descarregar até metade da carga.`, r`$e^{-t/\tau}=\frac12$.`, [r`$t=\tau\ln2$.`], r`$\approx0{,}69\tau$`),
      ex(r`Malha com $12$ V, $6$ V (opostas) e $3$ Ω. Corrente?`, r`Some as fem com sinal.`, [r`$\frac{12-6}{3}$.`], r`$2$ A`),
    ],
    [
      ex(r`Duas baterias ($10$ V com $1$ Ω e $6$ V com $1$ Ω) em paralelo alimentando $4$ Ω. Corrente no resistor?`, r`Nó de cima com potencial $V$: $\frac{10-V}1+\frac{6-V}1=\frac V4$.`, [r`$16=2{,}25V$: $V=7{,}11$.`], r`$\approx1{,}78$ A`),
      ex(r`Potência máxima que uma bateria de $12$ V e $0{,}2$ Ω entrega a uma carga.`, r`$R=r$: $\frac{\varepsilon^2}{4r}$.`, [r`$\frac{144}{0{,}8}$.`], r`$180$ W`),
      ex(r`Energia dissipada no resistor enquanto um capacitor $C$ carrega até $\varepsilon$.`, r`Bateria fornece $Q\varepsilon=C\varepsilon^2$.`, [r`Capacitor guarda $\frac12C\varepsilon^2$.`], r`$\frac12C\varepsilon^2$ (metade, qualquer que seja $R$)`),
      ex(r`Corrente de carga de um RC com $\varepsilon=10$ V, $R=1$ kΩ, $C=1\,\mu$F, em $t=1$ ms.`, r`$i=\frac{\varepsilon}{R}e^{-t/RC}$.`, [r`$10^{-2}e^{-1}$.`], r`$\approx3{,}7$ mA`),
      ex(r`Fio de $1$ Ω leva $10$ A para uma casa. Se a mesma potência fosse levada com o dobro da tensão, a perda no fio...`, r`$i$ cai à metade; perda $Ri^2$.`, [r`$\frac14$.`], r`Cai para $1/4$ (por isso se transmite em alta tensão)`),
    ],
    [
      ex(r`Circuito: $\varepsilon_1=12$ V no ramo 1 com $2$ Ω, $\varepsilon_2=6$ V no ramo 2 com $2$ Ω, ramo central só com $4$ Ω, todos entre os mesmos nós. Corrente no ramo central?`, r`Potencial do nó: $\frac{12-V}{2}+\frac{6-V}{2}=\frac V4$.`, [r`$18-2V=\frac V2$: $V=7{,}2$.`], r`$1{,}8$ A`),
      ex(r`Mostre que a potência na carga é máxima para $R=r$.`, r`$P=\frac{\varepsilon^2R}{(R+r)^2}$.`, [r`$\frac{dP}{dR}=0$: $(R+r)-2R=0$.`], r`$R=r$, com rendimento de $50\%$`),
      ex(r`Galvanômetro de $50$ Ω e fundo de escala $1$ mA. Que resistor em paralelo o transforma em amperímetro de $1$ A?`, r`Shunt leva $0{,}999$ A.`, [r`$R_s=\frac{50\cdot10^{-3}}{0{,}999}$.`], r`$\approx0{,}05$ Ω`),
      ex(r`Mesmo galvanômetro como voltímetro de $10$ V: resistor em série?`, r`$R_{total}=\frac{10}{10^{-3}}$.`, [r`$10\,000-50$.`], r`$9950$ Ω`),
      ex(r`Capacitor de $C$ carregado a $V_0$ se descarrega em $R$. Energia total dissipada (integre $Ri^2$).`, r`$i=\frac{V_0}Re^{-t/RC}$.`, [r`$\int_0^\infty\frac{V_0^2}{R}e^{-2t/RC}dt=\frac{V_0^2}{R}\frac{RC}{2}$.`], r`$\frac12CV_0^2$, toda a energia inicial`),
    ],
  ],
  moreTopics: [],
};
