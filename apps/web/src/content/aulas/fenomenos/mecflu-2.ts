import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const escoamentoInterno: Lesson = {
  slug: "escoamento-interno-viscoso-e-incompressivel",
  title: "Escoamento Interno Viscoso e Incompressível",
  summary: "Laminar e turbulento, perda de carga distribuída (Darcy, Moody) e localizada, sistemas de tubulação.",
  goals: [
    "Classificar o regime pelo número de Reynolds",
    "Calcular perdas distribuídas com Darcy-Weisbach",
    "Usar o diagrama de Moody e correlações para o fator de atrito",
    "Somar perdas localizadas e dimensionar bombas em sistemas",
  ],
  sections: [
    {
      id: "regimes",
      title: "Regimes de escoamento",
      blocks: [
        {
          type: "text",
          text: r`Em tubos, $Re=\frac{\rho VD}{\mu}$: **laminar** abaixo de $\approx2300$, **turbulento** acima de $\approx4000$. Para dutos não circulares, use o **diâmetro hidráulico** $D_h=\frac{4A}{P}$ (quadrado de lado $a$: $D_h=a$; retângulo: $\frac{2ab}{a+b}$).`,
        },
        {
          type: "text",
          text: r`Logo após a entrada, o perfil ainda está se desenvolvendo. No laminar, o comprimento de entrada é $\approx0{,}06\,Re\,D$.`,
        },
      ],
    },
    {
      id: "distribuida",
      title: "Perda de carga distribuída",
      blocks: [
        {
          type: "formula",
          title: "Darcy-Weisbach",
          text: r`$$h_L=f\,\frac LD\,\frac{V^2}{2g},\qquad\Delta p=\rho g\,h_L.$$`,
        },
        {
          type: "list",
          items: [
            r`**Laminar:** $f=\frac{64}{Re}$, independente da rugosidade. Equivale a Hagen-Poiseuille: $Q=\frac{\pi D^4\Delta p}{128\mu L}$.`,
            r`**Turbulento:** $f$ depende de $Re$ e da rugosidade relativa $\frac\varepsilon D$ (diagrama de **Moody** ou Colebrook). Tubo liso, $Re<10^5$: Blasius, $f=0{,}316\,Re^{-1/4}$.`,
            r`Em rugosidade total (turbulência plena), $f$ não depende mais de $Re$, e $h_L\propto V^2$.`,
          ],
        },
      ],
    },
    {
      id: "sistemas",
      title: "Perdas localizadas e sistemas",
      blocks: [
        {
          type: "formula",
          title: "Perdas localizadas",
          text: r`$h_L=K\frac{V^2}{2g}$ (válvulas, curvas, entradas e saídas). Alternativa: comprimento equivalente $L_{eq}=\frac{KD}{f}$. Saída para um reservatório: $K=1$.`,
        },
        {
          type: "list",
          items: [
            r`Altura da bomba: $H_B=\Delta z+\frac{\Delta p}{\gamma}+\sum h_L$.`,
            r`**Série:** mesma vazão, perdas somadas. **Paralelo:** mesma perda, vazões somadas.`,
            r`Tipos de problema: achar a perda (direto), achar a vazão ou achar o diâmetro (iterativos no turbulento).`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Até que Reynolds o escoamento em tubo é laminar?`, r`Valor crítico.`, [r`$\approx2300$.`], r`$Re\approx2300$`),
      ex(r`Fator de atrito laminar.`, r`Hagen-Poiseuille.`, [r`$\frac{64}{Re}$.`], r`$f=64/Re$`),
      ex(r`Equação de Darcy-Weisbach.`, r`Perda distribuída.`, [r`$h_L=f\frac LD\frac{V^2}{2g}$.`], r`$h_L=f\frac LD\frac{V^2}{2g}$`),
      ex(r`Fórmula da perda localizada.`, r`Coeficiente $K$.`, [r`$K\frac{V^2}{2g}$.`], r`$h_L=KV^2/(2g)$`),
      ex(r`Diâmetro hidráulico de um duto quadrado de lado $a$.`, r`$\frac{4A}{P}$.`, [r`$\frac{4a^2}{4a}$.`], r`$a$`),
    ],
    [
      ex(r`$Re=1000$. Fator de atrito?`, r`Laminar.`, [r`$\frac{64}{1000}$.`], r`$0{,}064$`),
      ex(r`$f=0{,}02$, $L=100$ m, $D=0{,}1$ m, $V=2$ m/s. Perda de carga?`, r`Darcy.`, [r`$0{,}02\cdot1000\cdot\frac{4}{19{,}62}$.`], r`$\approx4{,}1$ m`),
      ex(r`Queda de pressão correspondente (água).`, r`$\rho gh_L$.`, [r`$9810\cdot4{,}08$.`], r`$\approx40$ kPa`),
      ex(r`Diâmetro hidráulico de um duto de $0{,}2\times0{,}4$ m.`, r`$\frac{2ab}{a+b}$.`, [r`$\frac{0{,}16}{0{,}6}$.`], r`$\approx0{,}27$ m`),
      ex(r`Comprimento de entrada laminar com $Re=1000$ e $D=0{,}02$ m.`, r`$0{,}06\,Re\,D$.`, [r`$0{,}06\cdot1000\cdot0{,}02$.`], r`$1{,}2$ m`),
    ],
    [
      ex(r`Válvula com $K=5$ e $V=2$ m/s. Perda?`, r`$K\frac{V^2}{2g}$.`, [r`$5\cdot\frac{4}{19{,}62}$.`], r`$\approx1{,}02$ m`),
      ex(r`Tubo liso com $Re=10^5$. Fator de atrito por Blasius.`, r`$0{,}316\,Re^{-1/4}$.`, [r`$Re^{1/4}\approx17{,}8$.`], r`$\approx0{,}018$`),
      ex(r`Bomba eleva água $20$ m, com $5$ m de perdas, entre reservatórios abertos. Altura da bomba?`, r`$\Delta z+h_L$.`, [r`$20+5$.`], r`$25$ m`),
      ex(r`Dois tubos em paralelo. O que eles têm em comum?`, r`Mesmos nós.`, [r`A mesma perda de carga.`], r`A perda de carga`),
      ex(r`Uma perda $K=2$ num tubo com $f=0{,}02$ e $D=0{,}1$ m. Comprimento equivalente?`, r`$\frac{KD}{f}$.`, [r`$\frac{0{,}2}{0{,}02}$.`], r`$10$ m`),
    ],
    [
      ex(r`Óleo ($\mu=0{,}1$ Pa·s, $\rho=900$): $D=0{,}02$ m, $L=10$ m, $\Delta p=40$ kPa. Vazão?`, r`Hagen-Poiseuille; confira $Re$ depois.`, [r`$\frac{\pi(0{,}02)^4\cdot40\,000}{128\cdot0{,}1\cdot10}\approx1{,}57\times10^{-4}$ m³/s.`, r`$V\approx0{,}5$ m/s, $Re\approx90$: laminar.`], r`$\approx1{,}6\times10^{-4}$ m³/s`),
      ex(r`Dobrando a vazão, a perda distribuída aumenta quanto no laminar? E em turbulência plena?`, r`$h_L\propto V$ e $h_L\propto V^2$.`, [r`Laminar: $\times2$. Rugoso: $\times4$.`], r`$2$ vezes e $4$ vezes`),
      ex(r`Por que achar a vazão num problema turbulento é iterativo?`, r`$f$ depende de $Re$.`, [r`Sem $V$ não se conhece $Re$ nem $f$: chuta-se $f$, calcula-se $V$ e repete-se.`], r`$f$ depende da própria vazão`),
      ex(r`Em turbulência plena, o que define $f$?`, r`Moody, à direita.`, [r`Só a rugosidade relativa.`], r`Apenas $\varepsilon/D$`),
      ex(r`Altura da bomba para $\Delta z=10$ m, $\Delta p=100$ kPa (água) e $3$ m de perdas.`, r`Converta a pressão.`, [r`$10+\frac{100\,000}{9810}+3$.`], r`$\approx23{,}2$ m`),
    ],
  ],
  moreTopics: [],
};

export const escoamentoExterno: Lesson = {
  slug: "escoamento-externo-viscoso-e-incompressivel",
  title: "Escoamento Externo Viscoso e Incompressível",
  summary: "Camada limite, arrasto de atrito e de pressão, sustentação e velocidade terminal.",
  goals: [
    "Descrever a camada limite e estimar sua espessura",
    "Calcular forças de arrasto e de sustentação",
    "Diferenciar arrasto de atrito e de pressão (separação)",
    "Calcular velocidades terminais, inclusive pela lei de Stokes",
  ],
  sections: [
    {
      id: "camada-limite",
      title: "Camada limite",
      blocks: [
        {
          type: "text",
          text: r`Junto à superfície, o fluido para (condição de não deslizamento). A **camada limite** é a região fina onde a velocidade vai de zero até a do escoamento livre. Numa placa plana, ela é laminar até $Re_x=\frac{Vx}{\nu}\approx5\times10^5$ e depois fica turbulenta.`,
        },
        {
          type: "formula",
          title: "Placa plana",
          text: r`Laminar: $\delta\approx\frac{5x}{\sqrt{Re_x}}$, $C_f=\frac{1{,}328}{\sqrt{Re_L}}$. Turbulenta: $\delta\approx\frac{0{,}37x}{Re_x^{1/5}}$, $C_f\approx\frac{0{,}074}{Re_L^{1/5}}$. Força de atrito por face: $F=C_f\cdot\frac12\rho V^2A$.`,
        },
      ],
    },
    {
      id: "arrasto",
      title: "Arrasto e sustentação",
      blocks: [
        {
          type: "formula",
          title: "Forças",
          text: r`$$F_D=C_D\,\tfrac12\rho V^2A,\qquad F_L=C_L\,\tfrac12\rho V^2A.$$ A potência para vencer o arrasto é $F_DV\propto V^3$.`,
        },
        {
          type: "list",
          items: [
            r`**Arrasto de atrito:** domina em corpos **aerodinâmicos** (perfis, placas alinhadas).`,
            r`**Arrasto de pressão:** domina em corpos **rombudos**: o escoamento se **separa** e forma uma esteira de baixa pressão atrás.`,
            r`**Crise do arrasto:** numa esfera, a camada limite turbulenta separa mais tarde, e $C_D$ cai bruscamente (por isso a bola de golfe tem covinhas).`,
            r`Esteiras de cilindros soltam vórtices com frequência dada pelo número de Strouhal ($St\approx0{,}2$).`,
          ],
        },
      ],
    },
    {
      id: "terminal",
      title: "Velocidade terminal",
      blocks: [
        {
          type: "formula",
          title: "Lei de Stokes (Re < 1)",
          text: r`$F_D=3\pi\mu DV$, ou $C_D=\frac{24}{Re}$. Velocidade terminal de uma esfera: $$V_t=\frac{(\rho_p-\rho)gD^2}{18\mu}.$$`,
        },
        {
          type: "text",
          text: r`Fora do regime de Stokes, iguale peso menos empuxo ao arrasto: $V_t=\sqrt{\frac{2mg}{\rho AC_D}}$ (desprezando o empuxo no ar).`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Fórmula da força de arrasto.`, r`Pressão dinâmica.`, [r`$C_D\frac12\rho V^2A$.`], r`$F_D=C_D\,\frac12\rho V^2A$`),
      ex(r`O que é a camada limite?`, r`Perto da parede.`, [r`Região onde a viscosidade importa e a velocidade vai de zero ao valor livre.`], r`Região de gradiente de velocidade junto à parede`),
      ex(r`Reynolds de transição numa placa plana.`, r`Valor típico.`, [r`$5\times10^5$.`], r`$\approx5\times10^5$`),
      ex(r`O que causa o arrasto de pressão?`, r`Esteira.`, [r`A separação da camada limite deixa baixa pressão atrás do corpo.`], r`Separação do escoamento`),
      ex(r`Lei de Stokes para o arrasto numa esfera.`, r`$Re<1$.`, [r`$3\pi\mu DV$.`], r`$F=3\pi\mu DV$`),
    ],
    [
      ex(r`Carro com $C_D=0{,}3$, $A=2$ m², $V=30$ m/s, ar a $1{,}2$ kg/m³. Arrasto e potência?`, r`$F_D$ e $F_DV$.`, [r`$0{,}3\cdot0{,}5\cdot1{,}2\cdot900\cdot2=324$ N.`, r`$324\cdot30$.`], r`$324$ N e $\approx9{,}7$ kW`),
      ex(r`Placa no ar ($\nu=1{,}5\times10^{-5}$) a $3$ m/s. Espessura da camada limite a $0{,}5$ m?`, r`$Re_x=10^5$: laminar.`, [r`$\frac{5\cdot0{,}5}{316}$.`], r`$\approx7{,}9$ mm`),
      ex(r`Dobrando a velocidade, o que acontece com o arrasto e a potência ($C_D$ fixo)?`, r`$V^2$ e $V^3$.`, [r`$4$ e $8$.`], r`Arrasto $\times4$, potência $\times8$`),
      ex(r`Avião com $\rho=1{,}2$, $V=50$ m/s, $A=20$ m², $C_L=0{,}5$. Sustentação?`, r`$C_L\frac12\rho V^2A$.`, [r`$0{,}5\cdot0{,}6\cdot2500\cdot20$.`], r`$15$ kN`),
      ex(r`Por que a bola de golfe tem covinhas?`, r`Crise do arrasto.`, [r`Provocam camada limite turbulenta, que separa mais tarde e reduz a esteira.`], r`Para reduzir o arrasto de pressão`),
    ],
    [
      ex(r`Coeficiente de atrito na placa com $Re_L=10^5$.`, r`$\frac{1{,}328}{\sqrt{Re_L}}$.`, [r`$\frac{1{,}328}{316}$.`], r`$\approx0{,}0042$`),
      ex(r`Força de atrito numa face dessa placa ($0{,}5$ m por $1$ m, $3$ m/s, $\rho=1{,}2$).`, r`$C_f\frac12\rho V^2A$.`, [r`$0{,}0042\cdot5{,}4\cdot0{,}5$.`], r`$\approx0{,}011$ N`),
      ex(r`Corpo aerodinâmico ou rombudo: qual arrasto domina em cada?`, r`Separação.`, [r`Aerodinâmico: atrito. Rombudo: pressão.`], r`Atrito e pressão, respectivamente`),
      ex(r`$C_D$ de uma esfera em regime de Stokes com $Re=0{,}5$.`, r`$\frac{24}{Re}$.`, [r`$\frac{24}{0{,}5}$.`], r`$48$`),
      ex(r`O que o número de Strouhal descreve?`, r`Esteira de vórtices.`, [r`A frequência de desprendimento de vórtices: $St=\frac{fD}{V}$.`], r`Frequência de vórtices`),
    ],
    [
      ex(r`Grão de areia ($D=0{,}1$ mm, $\rho_p=2650$) na água ($\mu=10^{-3}$). Velocidade terminal?`, r`Stokes.`, [r`$\frac{1650\cdot9{,}81\cdot10^{-8}}{0{,}018}$.`, r`$Re\approx0{,}9$: Stokes vale.`], r`$\approx9$ mm/s`),
      ex(r`Paraquedista de $80$ kg, $C_DA=0{,}7$ m², $\rho=1{,}2$. Velocidade terminal?`, r`$\sqrt{\frac{2mg}{\rho C_DA}}$.`, [r`$\sqrt{\frac{1568}{0{,}84}}$.`], r`$\approx43$ m/s`),
      ex(r`Espessura turbulenta a $x=1$ m com $Re_x=10^6$.`, r`$\frac{0{,}37x}{Re_x^{1/5}}$.`, [r`$Re^{1/5}\approx15{,}8$.`], r`$\approx2{,}3$ cm`),
      ex(r`Por que perfis de asa terminam afinando?`, r`Gradiente de pressão adverso.`, [r`Uma recuperação suave de pressão evita a separação e reduz o arrasto de pressão.`], r`Para evitar a separação`),
      ex(r`Por que a camada limite turbulenta resiste mais à separação?`, r`Mistura.`, [r`Ela traz fluido rápido para perto da parede, com mais energia para vencer o aumento de pressão.`], r`Mais quantidade de movimento junto à parede`),
    ],
  ],
  moreTopics: [],
};

export const canalAberto: Lesson = {
  slug: "escoamento-em-canal-aberto",
  title: "Escoamento em Canal Aberto",
  summary: "Número de Froude, energia específica, profundidade crítica, Manning, ressalto hidráulico e vertedores.",
  goals: [
    "Classificar o escoamento em subcrítico e supercrítico",
    "Usar energia específica e profundidade crítica",
    "Calcular escoamento uniforme com Manning",
    "Analisar o ressalto hidráulico e vertedores",
  ],
  sections: [
    {
      id: "froude",
      title: "Froude e energia específica",
      blocks: [
        {
          type: "text",
          text: r`Num canal, a superfície é livre e a pressão nela é atmosférica. O número de Froude $Fr=\frac{V}{\sqrt{gy}}$ compara a velocidade com a das ondas rasas $c=\sqrt{gy}$: **subcrítico** ($Fr<1$, lento e profundo), **supercrítico** ($Fr>1$, rápido e raso).`,
        },
        {
          type: "formula",
          title: "Energia específica",
          text: r`$$E=y+\frac{V^2}{2g}.$$ Para uma vazão por largura $q$, $E$ é mínima na **profundidade crítica** $y_c=\left(\frac{q^2}{g}\right)^{1/3}$, onde $Fr=1$ e $E_{min}=\frac32y_c$.`,
        },
      ],
    },
    {
      id: "uniforme",
      title: "Escoamento uniforme",
      blocks: [
        {
          type: "formula",
          title: "Manning (SI)",
          text: r`$$V=\frac1n\,R_h^{2/3}\,S^{1/2},\qquad R_h=\frac{A}{P_m},$$ com $P_m$ o perímetro molhado e $S$ a declividade. Concreto: $n\approx0{,}013$ a $0{,}015$.`,
        },
        {
          type: "text",
          text: r`A seção retangular mais eficiente (maior vazão para a mesma área) tem largura igual ao dobro da profundidade, $b=2y$.`,
        },
      ],
    },
    {
      id: "ressalto",
      title: "Ressalto hidráulico e vertedores",
      blocks: [
        {
          type: "formula",
          title: "Ressalto",
          text: r`Passagem brusca de supercrítico para subcrítico, com grande perda de energia: $$\frac{y_2}{y_1}=\frac12\left(\sqrt{1+8Fr_1^2}-1\right),\qquad h_L=\frac{(y_2-y_1)^3}{4y_1y_2}.$$`,
        },
        {
          type: "formula",
          title: "Vertedor retangular de parede delgada",
          text: r`$Q\approx1{,}84\,L\,H^{3/2}$ (SI), com $L$ a largura da soleira e $H$ a carga sobre ela.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Número de Froude em canais.`, r`Velocidade e profundidade.`, [r`$\frac{V}{\sqrt{gy}}$.`], r`$Fr=V/\sqrt{gy}$`),
      ex(r`O que é escoamento subcrítico?`, r`$Fr<1$.`, [r`Lento e profundo; perturbações sobem o canal.`], r`$Fr<1$`),
      ex(r`Raio hidráulico.`, r`Área e perímetro molhado.`, [r`$\frac{A}{P_m}$.`], r`$R_h=A/P_m$`),
      ex(r`Energia específica.`, r`Profundidade mais carga cinética.`, [r`$y+\frac{V^2}{2g}$.`], r`$E=y+V^2/(2g)$`),
      ex(r`Velocidade de uma onda rasa em profundidade $y$.`, r`$\sqrt{gy}$.`, [r`Celeridade.`], r`$c=\sqrt{gy}$`),
    ],
    [
      ex(r`Canal retangular de $2$ m com $y=1$ m. Raio hidráulico?`, r`$A=2$, $P_m=4$.`, [r`$\frac24$.`], r`$0{,}5$ m`),
      ex(r`Esse canal com $n=0{,}015$ e $S=0{,}001$. Velocidade e vazão?`, r`Manning.`, [r`$\frac{1}{0{,}015}\cdot0{,}63\cdot0{,}0316\approx1{,}33$ m/s.`, r`$Q=2\cdot1{,}33$.`], r`$\approx1{,}33$ m/s e $\approx2{,}7$ m³/s`),
      ex(r`Froude desse escoamento.`, r`$\frac{1{,}33}{\sqrt{9{,}81}}$.`, [r`$\approx0{,}42$.`], r`$\approx0{,}42$: subcrítico`),
      ex(r`Profundidade crítica para $q=2$ m²/s.`, r`$(q^2/g)^{1/3}$.`, [r`$\left(\frac{4}{9{,}81}\right)^{1/3}$.`], r`$\approx0{,}74$ m`),
      ex(r`Energia específica com $y=1$ m e $V=2$ m/s.`, r`$y+\frac{V^2}{2g}$.`, [r`$1+0{,}204$.`], r`$\approx1{,}20$ m`),
    ],
    [
      ex(r`Ressalto com $y_1=0{,}5$ m e $V_1=6$ m/s. Profundidade conjugada?`, r`$Fr_1=\frac{6}{\sqrt{4{,}905}}\approx2{,}71$.`, [r`$\frac{0{,}5}{2}(\sqrt{1+8\cdot7{,}34}-1)=0{,}25(7{,}73-1)$.`], r`$y_2\approx1{,}68$ m`),
      ex(r`Perda de energia nesse ressalto.`, r`$\frac{(y_2-y_1)^3}{4y_1y_2}$.`, [r`$\frac{1{,}18^3}{4\cdot0{,}5\cdot1{,}68}$.`], r`$\approx0{,}49$ m`),
      ex(r`Energia específica mínima para $y_c=0{,}74$ m.`, r`$\frac32y_c$.`, [r`$1{,}5\cdot0{,}74$.`], r`$\approx1{,}11$ m`),
      ex(r`Seção retangular mais eficiente.`, r`Raio hidráulico máximo.`, [r`$b=2y$.`], r`Largura igual ao dobro da profundidade`),
      ex(r`O que é escoamento uniforme?`, r`Profundidade.`, [r`Profundidade e velocidade constantes ao longo do canal; o peso equilibra o atrito.`], r`Profundidade constante (normal)`),
    ],
    [
      ex(r`Vertedor retangular de $2$ m com carga de $0{,}3$ m. Vazão?`, r`$1{,}84LH^{3/2}$.`, [r`$1{,}84\cdot2\cdot0{,}164$.`], r`$\approx0{,}60$ m³/s`),
      ex(r`O que é declividade suave e íngreme?`, r`Compare $y_n$ com $y_c$.`, [r`Suave: $y_n>y_c$. Íngreme: $y_n<y_c$.`], r`Pela comparação entre profundidade normal e crítica`),
      ex(r`Para que serve o ressalto a jusante de vertedouros?`, r`Energia.`, [r`Dissipa energia e evita erosão do leito.`], r`Dissipar energia`),
      ex(r`Uma perturbação num canal supercrítico sobe o canal?`, r`$V>c$.`, [r`A onda é arrastada para jusante.`], r`Não`),
      ex(r`Um degrau no fundo de um canal subcrítico: a superfície sobe ou desce?`, r`Energia específica diminui sobre o degrau.`, [r`No ramo subcrítico, menos $E$ significa menor $y$: a superfície desce.`], r`Desce`),
    ],
  ],
  moreTopics: [],
};

export const maquinasFluxo: Lesson = {
  slug: "maquinas-de-fluxo",
  title: "Máquinas de Fluxo",
  summary: "Bombas e turbinas: potência, rendimento, equação de Euler, curvas, leis de semelhança e cavitação.",
  goals: [
    "Calcular potência e rendimento de bombas e turbinas",
    "Usar a equação de Euler das turbomáquinas",
    "Achar o ponto de operação e usar as leis de semelhança",
    "Evitar cavitação com o NPSH",
  ],
  sections: [
    {
      id: "potencia",
      title: "Potência e rendimento",
      blocks: [
        {
          type: "text",
          text: r`Máquinas de fluxo trocam energia com o fluido por meio de um rotor. **Bombas** (e ventiladores, compressores) dão energia; **turbinas** (Pelton, Francis, Kaplan) retiram.`,
        },
        {
          type: "formula",
          title: "Potências",
          text: r`Hidráulica: $P_h=\rho gQH$. Bomba: $P_{eixo}=\frac{\rho gQH}{\eta}$. Turbina: $P_{eixo}=\eta\,\rho gQH$.`,
        },
        {
          type: "formula",
          title: "Equação de Euler",
          text: r`$$H=\frac{u_2V_{t2}-u_1V_{t1}}{g},$$ com $u=\omega r$ a velocidade da pá e $V_t$ a componente tangencial da velocidade absoluta. Na turbina Pelton, o rendimento é máximo com a pá a metade da velocidade do jato.`,
        },
      ],
    },
    {
      id: "curvas",
      title: "Curvas e semelhança",
      blocks: [
        {
          type: "text",
          text: r`A curva da bomba ($H$ diminui com $Q$) cruza a **curva do sistema** ($H_{sis}=\Delta z+kQ^2$) no **ponto de operação**. Duas bombas em **série** somam as alturas; em **paralelo**, as vazões.`,
        },
        {
          type: "formula",
          title: "Leis de afinidade",
          text: r`$$\frac{Q_2}{Q_1}=\frac{N_2}{N_1}\left(\frac{D_2}{D_1}\right)^3,\quad\frac{H_2}{H_1}=\left(\frac{N_2}{N_1}\right)^2\left(\frac{D_2}{D_1}\right)^2,\quad\frac{P_2}{P_1}=\left(\frac{N_2}{N_1}\right)^3\left(\frac{D_2}{D_1}\right)^5.$$`,
        },
        {
          type: "text",
          text: r`A **velocidade específica** $N_s=\frac{N\sqrt Q}{H^{3/4}}$ indica o tipo de rotor: baixa para radial (muita altura, pouca vazão) e alta para axial (muita vazão, pouca altura).`,
        },
      ],
    },
    {
      id: "cavitacao",
      title: "Cavitação",
      blocks: [
        {
          type: "text",
          text: r`Se a pressão na entrada do rotor cair abaixo da pressão de vapor, formam-se bolhas que implodem e corroem as pás: **cavitação**. Para evitá-la, $NPSH_{disp}>NPSH_{req}$ (dado pelo fabricante).`,
        },
        {
          type: "formula",
          title: "NPSH disponível",
          text: r`$$NPSH_d=\frac{p_{atm}-p_v}{\gamma}-z_s-h_{L,s},$$ com $z_s$ a altura da bomba acima do nível de sucção.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Diferença entre bomba e turbina.`, r`Sentido da energia.`, [r`Bomba dá energia ao fluido; turbina retira.`], r`Bomba fornece; turbina extrai`),
      ex(r`Potência hidráulica.`, r`$\gamma QH$.`, [r`$\rho gQH$.`], r`$P_h=\rho gQH$`),
      ex(r`O que é cavitação?`, r`Pressão de vapor.`, [r`Formação e colapso de bolhas de vapor onde a pressão cai abaixo da de vapor.`], r`Vaporização local seguida de colapso`),
      ex(r`O que define o ponto de operação?`, r`Duas curvas.`, [r`Encontro da curva da bomba com a do sistema.`], r`Bomba cruza sistema`),
      ex(r`Bombas em série somam o quê?`, r`Mesma vazão.`, [r`As alturas.`], r`As alturas manométricas`),
    ],
    [
      ex(r`Bomba com $Q=0{,}02$ m³/s, $H=30$ m, $\eta=0{,}75$ (água). Potência no eixo?`, r`$\frac{\gamma QH}{\eta}$.`, [r`$\frac{9810\cdot0{,}6}{0{,}75}$.`], r`$\approx7{,}8$ kW`),
      ex(r`A rotação dobra. O que acontece com $Q$, $H$ e $P$?`, r`Afinidade.`, [r`$\times2$, $\times4$, $\times8$.`], r`$Q\times2$, $H\times4$, $P\times8$`),
      ex(r`Bombas em paralelo somam o quê?`, r`Mesma altura.`, [r`As vazões.`], r`As vazões`),
      ex(r`Turbina com $Q=2$ m³/s, $H=100$ m e $\eta=0{,}9$. Potência?`, r`$\eta\gamma QH$.`, [r`$0{,}9\cdot9810\cdot200$.`], r`$\approx1{,}77$ MW`),
      ex(r`Condição para não cavitar.`, r`NPSH.`, [r`$NPSH_d>NPSH_r$.`], r`$NPSH_{disp}>NPSH_{req}$`),
    ],
    [
      ex(r`Euler: $u_2=20$ m/s, $V_{t2}=15$ m/s, entrada sem giro. Altura teórica?`, r`$\frac{u_2V_{t2}}{g}$.`, [r`$\frac{300}{9{,}81}$.`], r`$\approx30{,}6$ m`),
      ex(r`Jato de $40$ m/s numa Pelton. Velocidade ideal da pá?`, r`Metade.`, [r`$20$ m/s.`], r`$20$ m/s`),
      ex(r`Rotor com diâmetro $20\%$ maior, mesma rotação. $Q$ e $H$?`, r`$D^3$ e $D^2$.`, [r`$1{,}2^3$ e $1{,}2^2$.`], r`$Q\times1{,}73$ e $H\times1{,}44$`),
      ex(r`Velocidade específica alta indica que tipo de rotor?`, r`Muita vazão, pouca altura.`, [r`Axial.`], r`Axial (hélice)`),
      ex(r`Por que fechar parcialmente a válvula de recalque reduz a vazão?`, r`Curva do sistema.`, [r`Aumenta a perda, a curva do sistema fica mais íngreme e o ponto de operação vai para menor $Q$.`], r`Desloca o ponto de operação`),
    ],
    [
      ex(r`$p_{atm}=101{,}3$ kPa, $p_v=2{,}3$ kPa, $\gamma=9{,}79$ kN/m³, bomba $3$ m acima da água, $1$ m de perdas na sucção. $NPSH_d$?`, r`Fórmula.`, [r`$\frac{99}{9{,}79}-3-1\approx10{,}1-4$.`], r`$\approx6{,}1$ m`),
      ex(r`Como aumentar o $NPSH$ disponível?`, r`Termos da fórmula.`, [r`Baixar a bomba, reduzir perdas na sucção, resfriar o líquido.`], r`Bomba mais baixa, sucção curta e larga, líquido frio`),
      ex(r`Bomba fornece $40$ m a $1750$ rpm. Que rotação para $60$ m?`, r`$H\propto N^2$.`, [r`$N=1750\sqrt{1{,}5}$.`], r`$\approx2143$ rpm`),
      ex(r`Curva do sistema $H=10+5000Q^2$ e bomba $H=40-10\,000Q^2$. Ponto de operação?`, r`Iguale.`, [r`$15\,000Q^2=30$; $Q^2=0{,}002$.`], r`$Q\approx0{,}045$ m³/s e $H=20$ m`),
      ex(r`Rendimento de uma bomba que entrega $5$ kW ao fluido com $6{,}25$ kW no eixo.`, r`Razão.`, [r`$\frac{5}{6{,}25}$.`], r`$80\%$`),
    ],
  ],
  moreTopics: [],
};
