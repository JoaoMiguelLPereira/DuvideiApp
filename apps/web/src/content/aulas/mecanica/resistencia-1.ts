import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const tensaoDeformacao: Lesson = {
  slug: "tensao-e-deformacao",
  title: "Tensão e Deformação",
  summary: "Tensão normal e de cisalhamento, deformação, lei de Hooke, Poisson e o diagrama tensão-deformação.",
  goals: [
    "Calcular tensões normais, de cisalhamento e de esmagamento",
    "Calcular deformações e usar a lei de Hooke",
    "Usar o coeficiente de Poisson e o módulo de cisalhamento",
    "Ler o diagrama tensão-deformação e dimensionar com coeficiente de segurança",
  ],
  sections: [
    {
      id: "tensao",
      title: "Tensão",
      blocks: [
        {
          type: "text",
          text: r`**Tensão** é força por unidade de área. Em engenharia se usa MPa: $1$ MPa $=1$ N/mm². Trabalhar em N e mm evita a maior parte dos erros de unidade.`,
        },
        {
          type: "formula",
          title: "Tensões médias",
          text: r`Normal: $\sigma=\frac{N}{A}$ (tração positiva). Cisalhamento: $\tau=\frac{V}{A}$; num pino em **cisalhamento duplo**, $\tau=\frac{V}{2A}$. Esmagamento (contato pino-chapa): $\sigma_e=\frac{P}{d\,t}$.`,
        },
        {
          type: "formula",
          title: "Dimensionamento",
          text: r`$\sigma_{adm}=\frac{\sigma_{esc}}{FS}$, com $FS>1$ o coeficiente de segurança. Área mínima: $A\ge\frac{N}{\sigma_{adm}}$.`,
        },
      ],
    },
    {
      id: "deformacao",
      title: "Deformação e lei de Hooke",
      blocks: [
        {
          type: "formula",
          title: "Deformações",
          text: r`Normal: $\varepsilon=\frac{\delta}{L}$ (adimensional). De cisalhamento: $\gamma$, a variação do ângulo reto, em radianos.`,
        },
        {
          type: "formula",
          title: "Lei de Hooke",
          text: r`$$\sigma=E\,\varepsilon,\qquad\tau=G\,\gamma,\qquad G=\frac{E}{2(1+\nu)}.$$ Aço: $E\approx200$ GPa; alumínio: $E\approx70$ GPa.`,
        },
        {
          type: "text",
          text: r`**Poisson:** ao esticar uma barra, ela afina: $\varepsilon_{trans}=-\nu\,\varepsilon_{long}$, com $\nu$ entre $0$ e $0{,}5$ (aço $\approx0{,}3$).`,
        },
      ],
    },
    {
      id: "diagrama",
      title: "Diagrama tensão-deformação",
      blocks: [
        {
          type: "list",
          items: [
            r`**Região elástica:** reta de inclinação $E$ até o limite de proporcionalidade; ao descarregar, volta ao início.`,
            r`**Escoamento:** a deformação cresce quase sem aumento de carga; fica deformação permanente.`,
            r`**Endurecimento** até a **tensão última** (máxima), depois **estricção** e ruptura.`,
            r`Material **dúctil** deforma muito antes de romper (aço, alumínio); **frágil** rompe quase sem deformar (ferro fundido, vidro, concreto).`,
          ],
        },
        {
          type: "text",
          text: r`A área sob a parte elástica é o **módulo de resiliência**, $u=\frac{\sigma^2}{2E}$; a área total é a **tenacidade**.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Força de $10$ kN numa área de $100$ mm². Tensão?`, r`N/mm² = MPa.`, [r`$\frac{10\,000}{100}$.`], r`$100$ MPa`),
      ex(r`Barra de $2$ m alonga $1$ mm. Deformação?`, r`$\frac{\delta}{L}$ nas mesmas unidades.`, [r`$\frac{1}{2000}$.`], r`$5\times10^{-4}$`),
      ex(r`Aço ($E=200$ GPa) com $\varepsilon=0{,}001$. Tensão?`, r`$\sigma=E\varepsilon$.`, [r`$200\,000\cdot0{,}001$ MPa.`], r`$200$ MPa`),
      ex(r`$\sigma_{esc}=250$ MPa e $FS=2$. Tensão admissível?`, r`Divida.`, [r`$\frac{250}{2}$.`], r`$125$ MPa`),
      ex(r`Diferencie tensão normal e de cisalhamento.`, r`Direção da força em relação à área.`, [r`Normal: força perpendicular à seção. Cisalhamento: força paralela.`], r`Perpendicular x paralela à seção`),
    ],
    [
      ex(r`Parafuso de $10$ mm em cisalhamento simples com $V=10$ kN. $\tau$?`, r`$A=\frac{\pi d^2}{4}$.`, [r`$A\approx78{,}5$ mm²; $\frac{10\,000}{78{,}5}$.`], r`$\approx127$ MPa`),
      ex(r`$\varepsilon_{long}=0{,}001$ e $\nu=0{,}3$. Deformação transversal?`, r`$-\nu\varepsilon$.`, [r`$-0{,}3\cdot0{,}001$.`], r`$-3\times10^{-4}$`),
      ex(r`$G$ para $E=200$ GPa e $\nu=0{,}25$.`, r`$\frac{E}{2(1+\nu)}$.`, [r`$\frac{200}{2{,}5}$.`], r`$80$ GPa`),
      ex(r`Diâmetro mínimo de uma barra com $50$ kN e $\sigma_{adm}=100$ MPa.`, r`$A=\frac{N}{\sigma}$.`, [r`$A=500$ mm²; $d=\sqrt{\frac{4\cdot500}{\pi}}$.`], r`$\approx25{,}2$ mm`),
      ex(r`Mesmo parafuso em cisalhamento duplo: o que muda?`, r`Duas seções resistem.`, [r`$\tau=\frac{V}{2A}$.`], r`A tensão cai à metade`),
    ],
    [
      ex(r`Barra de $d=20$ mm com $\varepsilon_{long}=0{,}0015$ e $\nu=0{,}3$. Variação do diâmetro?`, r`$\Delta d=\varepsilon_{trans}d$.`, [r`$-0{,}3\cdot0{,}0015\cdot20$.`], r`$-0{,}009$ mm`),
      ex(r`Pino de $10$ mm numa chapa de $8$ mm com $12$ kN. Tensão de esmagamento?`, r`$\frac{P}{dt}$.`, [r`$\frac{12\,000}{80}$.`], r`$150$ MPa`),
      ex(r`Módulo de resiliência com $\sigma=200$ MPa e $E=200$ GPa.`, r`$\frac{\sigma^2}{2E}$.`, [r`$\frac{40\,000}{400\,000}$ MPa.`], r`$0{,}1$ MJ/m³`),
      ex(r`Distorção de $0{,}002$ rad com $G=80$ GPa. Tensão de cisalhamento?`, r`$\tau=G\gamma$.`, [r`$80\,000\cdot0{,}002$.`], r`$160$ MPa`),
      ex(r`Cite as regiões do diagrama tensão-deformação do aço.`, r`Do início à ruptura.`, [r`Elástica, escoamento, endurecimento, estricção.`], r`Elástica, escoamento, endurecimento e estricção`),
    ],
    [
      ex(r`Barra com $\sigma=100$ MPa axial. Tensões num plano a $45^\circ$?`, r`$\sigma_\theta=\sigma\cos^2\theta$, $\tau_\theta=\sigma\sin\theta\cos\theta$.`, [r`$100\cdot0{,}5$ e $100\cdot0{,}5$.`], r`$\sigma=50$ MPa e $\tau=50$ MPa`),
      ex(r`Qual a maior tensão de cisalhamento numa barra tracionada com $\sigma$?`, r`Ocorre a $45^\circ$.`, [r`$\tau_{max}=\frac{\sigma}{2}$.`], r`$\sigma/2$, em planos a $45^\circ$`),
      ex(r`Variação relativa de volume com $\varepsilon=0{,}001$ e $\nu=0{,}3$ (tração simples).`, r`$\varepsilon_V=\varepsilon(1-2\nu)$.`, [r`$0{,}001\cdot0{,}4$.`], r`$4\times10^{-4}$`),
      ex(r`O que significa deformação permanente após o escoamento?`, r`Descarga.`, [r`Ao retirar a carga, a barra volta paralela à reta elástica e não ao zero.`], r`Sobra deformação plástica`),
      ex(r`O que representa a área total sob a curva tensão-deformação?`, r`Energia até romper.`, [r`Energia absorvida por volume até a ruptura.`], r`A tenacidade`),
    ],
  ],
  moreTopics: [],
};

export const cargasAxiais: Lesson = {
  slug: "cargas-axiais",
  title: "Cargas Axiais",
  summary: "Alongamento de barras, efeitos térmicos e barras estaticamente indeterminadas.",
  goals: [
    "Calcular alongamentos com δ = NL/(EA), inclusive por trechos",
    "Calcular deformações e tensões térmicas",
    "Resolver barras hiperestáticas com compatibilidade",
    "Usar concentração de tensões e energia de deformação",
  ],
  sections: [
    {
      id: "alongamento",
      title: "Alongamento",
      blocks: [
        {
          type: "formula",
          title: "Barra prismática",
          text: r`$$\delta=\frac{NL}{EA}.$$ Com vários trechos, some: $\delta=\sum\frac{N_iL_i}{E_iA_i}$. A rigidez axial é $k=\frac{EA}{L}$.`,
        },
        {
          type: "text",
          text: r`Para achar a força normal $N$ de cada trecho, corte a barra ali e faça o equilíbrio de um dos pedaços. **Saint-Venant:** longe dos pontos de aplicação da carga, a tensão é uniforme na seção.`,
        },
        {
          type: "formula",
          title: "Concentração de tensões e energia",
          text: r`Em furos e entalhes, $\sigma_{max}=K\,\sigma_{med}$. Energia armazenada: $U=\frac{N^2L}{2EA}=\frac{N\delta}{2}$.`,
        },
      ],
    },
    {
      id: "termica",
      title: "Efeitos térmicos",
      blocks: [
        {
          type: "formula",
          title: "Dilatação livre",
          text: r`$\delta_T=\alpha\,\Delta T\,L$ (aço: $\alpha\approx12\times10^{-6}$ /°C). Livre, a barra dilata sem tensão.`,
        },
        {
          type: "text",
          text: r`Se a barra está **presa entre paredes**, a dilatação é impedida e aparece compressão $\sigma=E\alpha\Delta T$. Com folga $g$, só a parte que passa da folga gera tensão: $\sigma=\frac{E(\alpha\Delta TL-g)}{L}$.`,
        },
      ],
    },
    {
      id: "hiperestaticas",
      title: "Barras estaticamente indeterminadas",
      blocks: [
        {
          type: "text",
          text: r`Quando o equilíbrio não basta, junte uma equação de **compatibilidade** (como as deformações se relacionam) e use $\delta=\frac{NL}{EA}$ para escrever as deformações em termos das forças.`,
        },
        {
          type: "example",
          statement: r`Barra bi-engastada de comprimento $L$ com carga $P$ a uma distância $a$ de $A$ (e $b$ de $B$). Reações?`,
          steps: [
            r`Equilíbrio: $R_A+R_B=P$.`,
            r`Compatibilidade: o trecho $AC$ alonga o que $CB$ encurta: $\frac{R_Aa}{EA}=\frac{R_Bb}{EA}$.`,
          ],
          answer: r`$R_A=\frac{Pb}{L}$ e $R_B=\frac{Pa}{L}$`,
        },
        {
          type: "text",
          text: r`Barras em paralelo com o mesmo alongamento dividem a carga na proporção de suas rigidezes $EA$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$N=20$ kN, $L=2$ m, $A=200$ mm², $E=200$ GPa. Alongamento?`, r`Tudo em N e mm.`, [r`$\frac{20\,000\cdot2000}{200\cdot200\,000}$.`], r`$1$ mm`),
      ex(r`Trilho de aço de $10$ m aquecido $50$ °C, livre. Dilatação?`, r`$\alpha\Delta TL$.`, [r`$12\times10^{-6}\cdot50\cdot10\,000$ mm.`], r`$6$ mm`),
      ex(r`Rigidez axial de uma barra.`, r`Força por alongamento.`, [r`$k=\frac{EA}{L}$.`], r`$k=EA/L$`),
      ex(r`O que diz o princípio de Saint-Venant?`, r`Longe da carga.`, [r`O efeito localizado da aplicação da carga some a uma distância da ordem da largura da peça.`], r`Longe da carga, a tensão fica uniforme`),
      ex(r`Área $400$ mm² e $\sigma_{adm}=150$ MPa. Carga máxima?`, r`$N=\sigma A$.`, [r`$150\cdot400$ N.`], r`$60$ kN`),
    ],
    [
      ex(r`Trecho 1: $30$ kN, $1$ m, $300$ mm². Trecho 2: $10$ kN, $1$ m, $100$ mm². $E=200$ GPa. Alongamento total?`, r`Some os trechos.`, [r`$\frac{30\,000\cdot1000}{300\cdot200\,000}=0{,}5$ e $\frac{10\,000\cdot1000}{100\cdot200\,000}=0{,}5$.`], r`$1$ mm`),
      ex(r`Barra de aço presa entre paredes e aquecida $40$ °C. Tensão?`, r`$E\alpha\Delta T$.`, [r`$200\,000\cdot12\times10^{-6}\cdot40$.`], r`$96$ MPa de compressão`),
      ex(r`Barra vertical com $20$ kN no meio e $10$ kN na ponta, ambas puxando para baixo. Força normal em cada metade?`, r`Corte e faça equilíbrio abaixo do corte.`, [r`Metade de baixo: $10$ kN. Metade de cima: $30$ kN.`], r`$30$ kN em cima e $10$ kN embaixo (tração)`),
      ex(r`Furo com $K=2$ e tensão média de $50$ MPa. Tensão máxima?`, r`$K\sigma_{med}$.`, [r`$2\cdot50$.`], r`$100$ MPa`),
      ex(r`Energia de deformação de uma barra com $N=20$ kN e $\delta=1$ mm.`, r`$\frac{N\delta}{2}$.`, [r`$\frac{20\,000\cdot1}{2}$ N·mm.`], r`$10$ J`),
    ],
    [
      ex(r`Barra bi-engastada de $3$ m com $30$ kN a $1$ m de $A$. Reações?`, r`$R_A=\frac{Pb}{L}$.`, [r`$R_A=\frac{30\cdot2}{3}$; $R_B=\frac{30\cdot1}{3}$.`], r`$R_A=20$ kN, $R_B=10$ kN`),
      ex(r`Duas barras em paralelo com $EA_1=2EA_2$ sustentam $90$ kN. Quanto cada uma leva?`, r`Mesmo alongamento.`, [r`Força proporcional a $EA$: $2:1$.`], r`$60$ kN e $30$ kN`),
      ex(r`Barra de aço de $1$ m com folga de $0{,}3$ mm até a parede. Que aquecimento fecha a folga?`, r`$\alpha\Delta TL=g$.`, [r`$\Delta T=\frac{0{,}3}{12\times10^{-6}\cdot1000}$.`], r`$25$ °C`),
      ex(r`Por que barras hiperestáticas precisam de equações de compatibilidade?`, r`Conte incógnitas.`, [r`O equilíbrio dá menos equações do que reações desconhecidas.`], r`Faltam equações de equilíbrio`),
      ex(r`Alongamento de uma barra pendurada sob o próprio peso.`, r`$N$ cresce linearmente até o topo.`, [r`$\delta=\int_0^L\frac{\rho gAx}{EA}dx$.`], r`$\delta=\frac{\rho gL^2}{2E}$`),
    ],
    [
      ex(r`Barra de aço de $1$ m com folga de $0{,}2$ mm, aquecida $40$ °C. Tensão?`, r`Dilatação livre $0{,}48$ mm.`, [r`Impedidos $0{,}28$ mm; $\sigma=\frac{200\,000\cdot0{,}28}{1000}$.`], r`$56$ MPa de compressão`),
      ex(r`Barra rígida articulada em $O$, presa por dois cabos iguais a $1$ m e $2$ m de $O$, com $30$ kN a $2$ m. Forças nos cabos?`, r`O cabo mais longe alonga o dobro.`, [r`$F_2=2F_1$ e $F_1\cdot1+F_2\cdot2=60$.`, r`$5F_1=60$.`], r`$F_1=12$ kN e $F_2=24$ kN`),
      ex(r`Tensão máxima numa barra de aço de $100$ m pendurada ($\rho=7850$ kg/m³, $g=9{,}8$).`, r`No topo: $\rho gL$.`, [r`$7850\cdot9{,}8\cdot100$ Pa.`], r`$\approx7{,}7$ MPa`),
      ex(r`Pilar de concreto ($A=10\,000$ mm², $E=25$ GPa) com tubo de aço ($A=1000$ mm², $E=200$ GPa) e $450$ kN. Tensão em cada um?`, r`Rigidezes $EA$: $250$ e $200$ (em MN).`, [r`Aço leva $\frac{200}{450}\cdot450=200$ kN; concreto $250$ kN.`], r`Aço $200$ MPa; concreto $25$ MPa`),
      ex(r`Na barra bi-engastada com carga $P$ no ponto $C$, como achar o deslocamento de $C$?`, r`Pelo trecho $AC$.`, [r`$\delta_C=\frac{R_Aa}{EA}=\frac{Pab}{EAL}$.`], r`$\delta_C=\frac{Pab}{EAL}$`),
    ],
  ],
  moreTopics: [],
};

export const torcao: Lesson = {
  slug: "torcao",
  title: "Torção",
  summary: "Eixos circulares: tensão de cisalhamento, ângulo de torção, potência e eixos hiperestáticos.",
  goals: [
    "Calcular a tensão de cisalhamento em eixos maciços e vazados",
    "Calcular o ângulo de torção",
    "Relacionar torque, potência e rotação",
    "Resolver eixos bi-engastados e tubos de parede fina",
  ],
  sections: [
    {
      id: "tensao",
      title: "Tensão de cisalhamento",
      blocks: [
        {
          type: "formula",
          title: "Fórmula da torção",
          text: r`$$\tau=\frac{T\rho}{J},\qquad\tau_{max}=\frac{Tc}{J}.$$ A tensão cresce **linearmente** do centro ($0$) até a superfície ($\rho=c$).`,
        },
        {
          type: "formula",
          title: "Momento polar de inércia",
          text: r`Maciço: $J=\frac{\pi c^4}{2}=\frac{\pi d^4}{32}$. Vazado: $J=\frac{\pi(c_e^4-c_i^4)}{2}$. Para maciço, $\tau_{max}=\frac{16T}{\pi d^3}$.`,
        },
        {
          type: "text",
          text: r`Como o miolo do eixo trabalha pouco, eixos **vazados** são mais eficientes para o mesmo peso. Materiais frágeis rompem numa hélice a $45^\circ$, onde a tração é máxima.`,
        },
      ],
    },
    {
      id: "angulo",
      title: "Ângulo de torção e potência",
      blocks: [
        {
          type: "formula",
          title: "Ângulo de torção",
          text: r`$$\phi=\frac{TL}{GJ}\ \text{(rad)},$$ somando trecho a trecho se o torque ou a seção mudam.`,
        },
        {
          type: "formula",
          title: "Potência",
          text: r`$P=T\omega$, com $\omega=2\pi f$ (rad/s). De rpm: $\omega=\frac{2\pi n}{60}$.`,
        },
      ],
    },
    {
      id: "hiperestaticos",
      title: "Eixos hiperestáticos e parede fina",
      blocks: [
        {
          type: "text",
          text: r`Eixo bi-engastado com torque $T$ aplicado a $a$ de $A$ e $b$ de $B$: equilíbrio $T_A+T_B=T$ e compatibilidade $\frac{T_Aa}{GJ}=\frac{T_Bb}{GJ}$, logo $T_A=\frac{Tb}{L}$ e $T_B=\frac{Ta}{L}$.`,
        },
        {
          type: "formula",
          title: "Tubo de parede fina",
          text: r`$\tau=\frac{T}{2tA_m}$, com $A_m$ a área delimitada pela linha média da parede.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Fórmula da tensão máxima de torção.`, r`Na superfície.`, [r`$\tau_{max}=\frac{Tc}{J}$.`], r`$\tau=Tc/J$`),
      ex(r`$J$ de um eixo maciço de raio $c$.`, r`Polar.`, [r`$\frac{\pi c^4}{2}$.`], r`$\frac{\pi c^4}{2}$`),
      ex(r`Onde a tensão de torção é nula?`, r`Varia linearmente com $\rho$.`, [r`No centro.`], r`No eixo (centro)`),
      ex(r`Fórmula do ângulo de torção.`, r`Parecida com $\delta=NL/EA$.`, [r`$\phi=\frac{TL}{GJ}$.`], r`$\phi=TL/(GJ)$`),
      ex(r`Relação entre potência e torque.`, r`Velocidade angular.`, [r`$P=T\omega$.`], r`$P=T\omega$`),
    ],
    [
      ex(r`Eixo maciço de $40$ mm com $T=1$ kN·m. $\tau_{max}$?`, r`$J=\frac{\pi\cdot20^4}{2}$.`, [r`$J\approx251\,327$ mm⁴; $\frac{10^6\cdot20}{251\,327}$.`], r`$\approx79{,}6$ MPa`),
      ex(r`Mesmo eixo com $L=1$ m e $G=80$ GPa. Ângulo de torção?`, r`$\frac{TL}{GJ}$.`, [r`$\frac{10^6\cdot1000}{80\,000\cdot251\,327}$.`], r`$\approx0{,}050$ rad ($2{,}85^\circ$)`),
      ex(r`Motor de $10$ kW a $1800$ rpm. Torque?`, r`$\omega=\frac{2\pi\cdot1800}{60}$.`, [r`$\omega\approx188{,}5$ rad/s; $T=\frac{10\,000}{188{,}5}$.`], r`$\approx53$ N·m`),
      ex(r`$J$ de um tubo com diâmetros $60$ e $40$ mm.`, r`$\frac{\pi(c_e^4-c_i^4)}{2}$.`, [r`$\frac{\pi(30^4-20^4)}{2}=\frac{\pi\cdot650\,000}{2}$.`], r`$\approx1{,}02\times10^6$ mm⁴`),
      ex(r`Diâmetro mínimo de um eixo maciço com $T=500$ N·m e $\tau_{adm}=50$ MPa.`, r`$c^3=\frac{2T}{\pi\tau}$.`, [r`$c^3=\frac{10^6}{50\pi}\approx6366$; $c\approx18{,}5$ mm.`], r`$d\approx37$ mm`),
    ],
    [
      ex(r`Trecho $AB$: $300$ N·m em $0{,}5$ m; trecho $BC$: $100$ N·m em $0{,}5$ m. $J=10^5$ mm⁴, $G=80$ GPa. Ângulo total?`, r`Some.`, [r`$\frac{(3\times10^5+10^5)\cdot500}{80\,000\cdot10^5}$.`], r`$0{,}025$ rad`),
      ex(r`Tubo com raios $30$ e $20$ mm e $\tau_{max}=60$ MPa. Tensão na face interna?`, r`Linear em $\rho$.`, [r`$60\cdot\frac{20}{30}$.`], r`$40$ MPa`),
      ex(r`Por que um eixo vazado economiza material?`, r`Distribuição da tensão.`, [r`O material perto do centro quase não trabalha; tirá-lo reduz pouco o $J$ e muito o peso.`], r`O centro trabalha pouco`),
      ex(r`Eixo bi-engastado com torque no meio (mesma seção). Torque em cada engaste?`, r`Simetria.`, [r`$\frac{T}{2}$ cada.`], r`$T/2$ em cada`),
      ex(r`Eixo de $50$ kW girando a $25$ Hz. Torque?`, r`$\omega=2\pi f$.`, [r`$\omega\approx157$ rad/s; $\frac{50\,000}{157}$.`], r`$\approx318$ N·m`),
    ],
    [
      ex(r`Eixo bi-engastado de $1{,}2$ m com $600$ N·m a $0{,}4$ m de $A$. Torques nos engastes?`, r`$T_A=\frac{Tb}{L}$.`, [r`$T_A=\frac{600\cdot0{,}8}{1{,}2}$; $T_B=\frac{600\cdot0{,}4}{1{,}2}$.`], r`$T_A=400$ N·m e $T_B=200$ N·m`),
      ex(r`Tubo de parede fina: $T=1$ kN·m, $t=2$ mm, raio médio $50$ mm. $\tau$?`, r`$A_m=\pi\cdot50^2$.`, [r`$\frac{10^6}{2\cdot2\cdot7854}$.`], r`$\approx31{,}8$ MPa`),
      ex(r`Deformação de cisalhamento na superfície de um eixo de raio $c$ com ângulo $\phi$ em $L$.`, r`Geometria.`, [r`$\gamma=\frac{c\,\phi}{L}$.`], r`$\gamma=c\phi/L$`),
      ex(r`Como rompe à torção um giz (frágil)?`, r`Tração máxima a $45^\circ$.`, [r`Fratura em hélice a $45^\circ$ do eixo.`], r`Superfície helicoidal a $45^\circ$`),
      ex(r`Dobrando o diâmetro de um eixo maciço, o que acontece com $\tau_{max}$ para o mesmo torque?`, r`$\tau\propto\frac{1}{d^3}$.`, [r`$2^3=8$.`], r`Cai a $\frac18$`),
    ],
  ],
  moreTopics: [],
};

export const flexao: Lesson = {
  slug: "flexao",
  title: "Flexão",
  summary: "Diagramas de esforço cortante e momento fletor, tensões de flexão e de cisalhamento em vigas.",
  goals: [
    "Traçar diagramas de cortante e momento",
    "Calcular a tensão de flexão com σ = My/I",
    "Calcular momentos de inércia de seções compostas",
    "Calcular cisalhamento em vigas e dimensionar perfis",
  ],
  sections: [
    {
      id: "diagramas",
      title: "Esforços internos",
      blocks: [
        {
          type: "text",
          text: r`Cortando a viga numa seção $x$, aparecem o **esforço cortante** $V$ e o **momento fletor** $M$ que equilibram o pedaço. Os diagramas mostram como eles variam ao longo da viga.`,
        },
        {
          type: "formula",
          title: "Relações diferenciais",
          text: r`$$\frac{dV}{dx}=-q,\qquad\frac{dM}{dx}=V.$$ O momento é **máximo** onde $V=0$. Sob carga uniforme $V$ é reta e $M$ parábola; sob cargas concentradas, $V$ pula e $M$ tem bico.`,
        },
        {
          type: "list",
          items: [
            r`Biapoiada com $P$ no meio: $M_{max}=\frac{PL}{4}$.`,
            r`Biapoiada com $q$ uniforme: $M_{max}=\frac{qL^2}{8}$.`,
            r`Balanço com $P$ na ponta: $M_{max}=PL$ no engaste.`,
          ],
        },
      ],
    },
    {
      id: "tensoes",
      title: "Tensões de flexão",
      blocks: [
        {
          type: "formula",
          title: "Fórmula da flexão",
          text: r`$$\sigma=-\frac{My}{I},\qquad\sigma_{max}=\frac{M}{W},\ W=\frac{I}{c}.$$ A tensão é zero na **linha neutra** (que passa pelo centroide) e máxima nas fibras extremas.`,
        },
        {
          type: "formula",
          title: "Momentos de inércia",
          text: r`Retângulo: $I=\frac{bh^3}{12}$ e $W=\frac{bh^2}{6}$. Círculo: $I=\frac{\pi d^4}{64}$. Seções compostas: **Steiner**, $I=\sum(I_i+A_id_i^2)$, com $d_i$ a distância do centroide da parte ao centroide total.`,
        },
        {
          type: "text",
          text: r`Com força normal junto (**flexão composta**): $\sigma=\frac{N}{A}\pm\frac{M}{W}$. Curvatura: $\frac1\rho=\frac{M}{EI}$.`,
        },
      ],
    },
    {
      id: "cisalhamento",
      title: "Cisalhamento na flexão",
      blocks: [
        {
          type: "formula",
          title: "Fórmula do cisalhamento",
          text: r`$$\tau=\frac{VQ}{It},$$ com $Q$ o momento estático da área acima do ponto. Na seção retangular, $\tau_{max}=\frac{3V}{2A}$ na linha neutra. Fluxo de cisalhamento (para pregos e soldas): $q=\frac{VQ}{I}$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Fórmula da tensão de flexão.`, r`Momento, distância, inércia.`, [r`$\sigma=\frac{My}{I}$.`], r`$\sigma=My/I$`),
      ex(r`$I$ de um retângulo de base $b$ e altura $h$ (eixo horizontal pelo centro).`, r`Altura ao cubo.`, [r`$\frac{bh^3}{12}$.`], r`$bh^3/12$`),
      ex(r`O que é a linha neutra?`, r`Tensão zero.`, [r`Fibras sem tensão normal; passa pelo centroide.`], r`Onde $\sigma=0$`),
      ex(r`Momento máximo de uma biapoiada com $P$ no meio.`, r`Reações $\frac P2$.`, [r`$\frac P2\cdot\frac L2$.`], r`$PL/4$`),
      ex(r`Relação entre $V$ e $M$.`, r`Derivada.`, [r`$\frac{dM}{dx}=V$.`], r`$dM/dx=V$`),
    ],
    [
      ex(r`Biapoiada de $4$ m com $q=10$ kN/m. $M_{max}$?`, r`$\frac{qL^2}{8}$.`, [r`$\frac{10\cdot16}{8}$.`], r`$20$ kN·m`),
      ex(r`Seção $100\times200$ mm com $M=20$ kN·m. $\sigma_{max}$?`, r`$I=\frac{100\cdot200^3}{12}$.`, [r`$I\approx6{,}67\times10^7$ mm⁴; $\frac{20\times10^6\cdot100}{6{,}67\times10^7}$.`], r`$30$ MPa`),
      ex(r`Balanço de $2$ m com $5$ kN na ponta. Momento no engaste?`, r`$PL$.`, [r`$5\cdot2$.`], r`$10$ kN·m`),
      ex(r`Módulo resistente da seção $100\times200$ mm.`, r`$\frac{bh^2}{6}$.`, [r`$\frac{100\cdot40\,000}{6}$.`], r`$\approx6{,}67\times10^5$ mm³`),
      ex(r`Cortante numa biapoiada com $P$ no meio.`, r`Reações.`, [r`$+\frac P2$ à esquerda e $-\frac P2$ à direita.`], r`$\pm P/2$`),
    ],
    [
      ex(r`Seção retangular de $20\,000$ mm² com $V=30$ kN. $\tau_{max}$?`, r`$\frac{3V}{2A}$.`, [r`$\frac{3\cdot30\,000}{2\cdot20\,000}$.`], r`$2{,}25$ MPa`),
      ex(r`Seção T: mesa $100\times20$ em cima, alma $20\times100$ embaixo. Altura do centroide (da base)?`, r`Áreas $2000$ e $2000$; centros $110$ e $50$.`, [r`$\frac{2000\cdot110+2000\cdot50}{4000}$.`], r`$80$ mm`),
      ex(r`Momento de inércia dessa seção T.`, r`Steiner com $d=30$ mm para as duas partes.`, [r`Mesa: $\frac{100\cdot20^3}{12}+2000\cdot30^2\approx1{,}867\times10^6$.`, r`Alma: $\frac{20\cdot100^3}{12}+2000\cdot30^2\approx3{,}467\times10^6$.`], r`$\approx5{,}33\times10^6$ mm⁴`),
      ex(r`Onde fica o momento máximo numa viga?`, r`Derivada nula.`, [r`Onde o cortante troca de sinal ($V=0$).`], r`Onde $V=0$`),
      ex(r`$M=40$ kN·m e $\sigma_{adm}=160$ MPa. Módulo resistente mínimo?`, r`$W=\frac{M}{\sigma}$.`, [r`$\frac{40\times10^6}{160}$ mm³.`], r`$250$ cm³`),
    ],
    [
      ex(r`Biapoiada de $6$ m com $12$ kN a $2$ m de $A$. $M_{max}$?`, r`Sob a carga.`, [r`$R_A=8$ kN; $8\cdot2$.`], r`$16$ kN·m`),
      ex(r`$N=100$ kN de compressão e $M=10$ kN·m numa seção de $A=20\,000$ mm² e $W=6{,}67\times10^5$ mm³. Tensões extremas?`, r`$-\frac NA\pm\frac MW$.`, [r`$-5\pm15$.`], r`$-20$ MPa e $+10$ MPa`),
      ex(r`Raio de curvatura com $M=20$ kN·m e $EI=2\times10^{13}$ N·mm².`, r`$\rho=\frac{EI}{M}$.`, [r`$\frac{2\times10^{13}}{2\times10^7}$ mm.`], r`$10^6$ mm $=1$ km`),
      ex(r`Como tratar uma viga de madeira reforçada com chapa de aço?`, r`Seção transformada.`, [r`Multiplica-se a largura do aço por $n=\frac{E_{aço}}{E_{madeira}}$ e calcula-se como um único material.`], r`Seção transformada com $n=E_2/E_1$`),
      ex(r`Pregos ligam duas tábuas de uma viga. O que define o espaçamento?`, r`Fluxo de cisalhamento.`, [r`$s=\frac{F_{prego}}{q}$, com $q=\frac{VQ}{I}$.`], r`$s=F_{prego}\,I/(VQ)$`),
    ],
  ],
  moreTopics: [],
};
