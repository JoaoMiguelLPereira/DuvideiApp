import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const transformacaoTensoes: Lesson = {
  slug: "transformacao-de-tensoes",
  title: "Transformação de Tensões",
  summary: "Estado plano de tensões, tensões principais, círculo de Mohr, vasos de pressão e critérios de falha.",
  goals: [
    "Transformar tensões para um plano inclinado",
    "Calcular tensões principais e cisalhamento máximo",
    "Usar o círculo de Mohr",
    "Aplicar Tresca e von Mises e analisar vasos de pressão",
  ],
  sections: [
    {
      id: "transformacao",
      title: "Estado plano de tensões",
      blocks: [
        {
          type: "text",
          text: r`Quando você calcula uma viga ou um eixo, normalmente encontra as tensões $\sigma_x$, $\sigma_y$ e $\tau_{xy}$ alinhadas com os eixos horizontal e vertical. Só que uma solda, uma trinca ou a fibra de uma madeira podem estar inclinadas em um ângulo $\theta$. O estado de esforço naquele ponto da peça é exatamente o mesmo — o que muda é apenas a **orientação do corte** que estamos observando.`,
        },
        {
          type: "intuition",
          title: "Mesmo ponto, ângulo de visão diferente",
          text: r`Imagine recortar uma pequena cunha triangular no ponto analisado, com a face inclinada de um ângulo $\theta$, e impor equilíbrio de forças ($\sum F_{x'}=0$ e $\sum F_{y'}=0$). É daí que nascem as equações de transformação. Um detalhe valioso para conferir contas: para qualquer ângulo $\theta$, a soma $\sigma_{x'}+\sigma_{y'}=\sigma_x+\sigma_y$ **nunca muda** (é um invariante do estado de tensões).`,
        },
        {
          type: "list",
          items: [
            r`**Convenção de sinais:** $\sigma>0$ indica **tração** e $\sigma<0$ indica **compressão**.`,
            r`**Cisalhamento positivo ($\tau_{xy}>0$):** na face direita ($+x$), a seta aponta para cima ($+y$).`,
            r`**Ângulo $\theta$:** positivo no sentido **anti-horário** a partir do eixo $x$.`,
          ],
        },
        {
          type: "formula",
          title: "Equações de transformação no plano",
          text: r`$$\sigma_{x'}=\frac{\sigma_x+\sigma_y}{2}+\frac{\sigma_x-\sigma_y}{2}\cos2\theta+\tau_{xy}\sin2\theta,$$ $$\tau_{x'y'}=-\frac{\sigma_x-\sigma_y}{2}\sin2\theta+\tau_{xy}\cos2\theta.$$ Para achar $\sigma_{y'}$ (a tensão normal na face perpendicular a $x'$), use o invariante: $\sigma_{y'}=\sigma_x+\sigma_y-\sigma_{x'}$ (ou troque $\theta$ por $\theta+90^\circ$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Tensões em um plano inclinado",
          open: true,
          statement: r`Num ponto, o estado plano de tensões é $\sigma_x=80\text{ MPa}$, $\sigma_y=20\text{ MPa}$ e $\tau_{xy}=40\text{ MPa}$. Determine $\sigma_{x'}$, $\sigma_{y'}$ e $\tau_{x'y'}$ para um elemento girado de $\theta=45^\circ$ no sentido anti-horário.`,
          understand: r`Não precisamos redesenhar a cunha do zero: basta identificar os termos $\frac{\sigma_x+\sigma_y}{2}$ e $\frac{\sigma_x-\sigma_y}{2}$ e substituir $2\theta=90^\circ$ nas equações de transformação.`,
          steps: [
            r`**Calcule a média e a semidiferença:** $$\frac{\sigma_x+\sigma_y}{2}=\frac{80+20}{2}=50\text{ MPa}, \qquad \frac{\sigma_x-\sigma_y}{2}=\frac{80-20}{2}=30\text{ MPa}.$$`,
            r`**Calcule $2\theta$ e os termos trigonométricos:** para $\theta=45^\circ$, temos $2\theta=90^\circ$, logo $\cos90^\circ=0$ e $\sin90^\circ=1$.`,
            r`**Substitua na equação de $\sigma_{x'}$:** $$\sigma_{x'}=50+30\cos90^\circ+40\sin90^\circ=50+0+40=90\text{ MPa}.$$`,
            r`**Substitua na equação de $\tau_{x'y'}$:** $$\tau_{x'y'}=-30\sin90^\circ+40\cos90^\circ=-30(1)+0=-30\text{ MPa}.$$`,
            r`**Encontre $\sigma_{y'}$ pelo invariante** ($\sigma_{x'}+\sigma_{y'}=\sigma_x+\sigma_y$): $$\sigma_{y'}=(80+20)-90=10\text{ MPa}.$$`,
          ],
          answer: r`$\sigma_{x'}=90\text{ MPa}$, $\sigma_{y'}=10\text{ MPa}$ e $\tau_{x'y'}=-30\text{ MPa}$`,
          pitfalls: [
            r`Usar $\theta$ em vez de **$2\theta$** dentro do seno e do cosseno — o fator $2$ vem das áreas projetadas e componentes das forças na cunha.`,
          ],
          takeaway: r`Sempre confira sua conta somando $\sigma_{x'}+\sigma_{y'}$: se não der igual a $\sigma_x+\sigma_y$, houve erro de sinal ou ângulo.`,
        },
      ],
    },
    {
      id: "principais",
      title: "Tensões principais e círculo de Mohr",
      blocks: [
        {
          type: "text",
          text: r`Para dimensionar uma peça com segurança, não basta saber as tensões num eixo qualquer — precisamos encontrar o **pior cenário** naquele ponto: a maior e a menor tensão normal possíveis (**tensões principais** $\sigma_1$ e $\sigma_2$) e a maior tensão de cisalhamento.`,
        },
        {
          type: "formula",
          title: "Tensões principais e cisalhamento máximo no plano",
          text: r`$$\sigma_{1,2}=\sigma_{med}\pm R, \qquad \sigma_{med}=\frac{\sigma_x+\sigma_y}{2}, \qquad R=\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}.$$ Nos **planos principais** não há cisalhamento ($\tau=0$); sua orientação satisfaz $\tan2\theta_p=\dfrac{2\tau_{xy}}{\sigma_x-\sigma_y}$. O cisalhamento máximo no plano vale $\tau_{max,\text{plano}}=R$, ocorre a $45^\circ$ dos planos principais, e nesses planos a tensão normal é $\sigma_{med}$.`,
        },
        {
          type: "intuition",
          title: "O Círculo de Mohr: a geometria por trás das fórmulas",
          text: r`Se você isolar $\sigma_{x'}-\sigma_{med}$ e $\tau_{x'y'}$ nas equações de transformação e elevar ao quadrado somando, chega à equação de uma circunferência: $(\sigma-\sigma_{med})^2+\tau^2=R^2$. Isso é o **Círculo de Mohr**: centro em $C=(\sigma_{med},0)$ e raio $R$. Cada plano do material é um ponto do círculo; girar $\theta$ na peça equivale a girar **$2\theta$** no círculo. Os extremos esquerdo e direito são $\sigma_2$ e $\sigma_1$, e o topo e a base marcam $\pm R$.`,
        },
        {
          type: "recipe",
          title: "Roteiro rápido para achar tensões e ângulos principais",
          steps: [
            r`Calcule o centro do círculo $\sigma_{med}=\frac{\sigma_x+\sigma_y}{2}$ e a semidiferença $a=\frac{\sigma_x-\sigma_y}{2}$.`,
            r`Calcule o raio $R=\sqrt{a^2+\tau_{xy}^2}$. Daqui saem direto $\sigma_1=\sigma_{med}+R$, $\sigma_2=\sigma_{med}-R$ e $\tau_{max,\text{plano}}=R$.`,
            r`Ache o ângulo principal com $\tan2\theta_p=\frac{2\tau_{xy}}{\sigma_x-\sigma_y}$ (lembrando de dividir o ângulo por $2$ para obter $\theta_p$).`,
            r`Para saber se $\theta_p$ corresponde a $\sigma_1$ ou a $\sigma_2$, substitua $\theta_p$ na equação de $\sigma_{x'}$ (o outro plano principal fica a $\theta_p+90^\circ$).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Tensões principais e orientação",
          open: true,
          statement: r`Para $\sigma_x=90\text{ MPa}$, $\sigma_y=10\text{ MPa}$ e $\tau_{xy}=30\text{ MPa}$, encontre as tensões principais, o cisalhamento máximo no plano e o ângulo do plano de $\sigma_1$.`,
          understand: r`Vamos calcular o centro $\sigma_{med}$ e o raio $R$ do Círculo de Mohr, encontrar $\sigma_1,\sigma_2$, e depois identificar em que ângulo $\sigma_1$ atua.`,
          steps: [
            r`**Calcule $\sigma_{med}$ e a semidiferença:** $$\sigma_{med}=\frac{90+10}{2}=50\text{ MPa}, \qquad \frac{\sigma_x-\sigma_y}{2}=\frac{90-10}{2}=40\text{ MPa}.$$`,
            r`**Calcule o raio $R$:** $$R=\sqrt{40^2+30^2}=\sqrt{1600+900}=\sqrt{2500}=50\text{ MPa}.$$`,
            r`**Determine $\sigma_1$, $\sigma_2$ e $\tau_{max,\text{plano}}$:** $$\sigma_1=50+50=100\text{ MPa}, \qquad \sigma_2=50-50=0\text{ MPa}, \qquad \tau_{max,\text{plano}}=R=50\text{ MPa}.$$`,
            r`**Ache $\theta_p$:** $$\tan2\theta_p=\frac{2\cdot30}{90-10}=\frac{60}{80}=0{,}75 \implies 2\theta_p\approx36{,}9^\circ \implies \theta_p\approx18{,}4^\circ.$$`,
            r`**Confirme qual tensão principal está em $\theta_p\approx18{,}4^\circ$:** como $\cos(36{,}9^\circ)=0{,}8$ e $\sin(36{,}9^\circ)=0{,}6$, $$\sigma_{x'}=50+40(0{,}8)+30(0{,}6)=50+32+18=100\text{ MPa}=\sigma_1.$$ Logo, $\sigma_1$ atua a $18{,}4^\circ$ (anti-horário) e $\sigma_2=0$ atua a $108{,}4^\circ$.`,
          ],
          answer: r`$\sigma_1=100\text{ MPa}$ (em $\theta_p\approx18{,}4^\circ$), $\sigma_2=0$, $\tau_{max,\text{plano}}=50\text{ MPa}$`,
          takeaway: r`Repare no triângulo $3\text{-}4\text{-}5$: sempre que os catetos forem múltiplos de $3$ e $4$, o raio $R$ sai exato na hora.`,
        },
        {
          type: "warning",
          text: r`Cuidado com o **cisalhamento máximo absoluto (3D)**! No estado plano existe uma terceira tensão principal fora do plano, $\sigma_3=0$. Portanto existem três círculos de Mohr (entre $\sigma_1,\sigma_2$, $\sigma_1,0$ e $\sigma_2,0$), e vale $\tau_{abs}=\max\!\left(\frac{|\sigma_1-\sigma_2|}{2},\,\frac{|\sigma_1|}{2},\,\frac{|\sigma_2|}{2}\right)$. Se $\sigma_1$ e $\sigma_2$ tiverem o **mesmo sinal**, $\tau_{abs}=\frac{\max(|\sigma_1|,|\sigma_2|)}{2}$, que é **maior** que $R$!`,
        },
        {
          type: "checkpoint",
          question: r`Num ponto em estado plano de tensões, obtiveram-se $\sigma_1=120\text{ MPa}$ e $\sigma_2=40\text{ MPa}$ (ambas de tração, com $\sigma_3=0$). Qual é o cisalhamento máximo **absoluto** $\tau_{abs}$ nesse ponto?`,
          options: [
            {
              label: r`$40\text{ MPa}$`,
              feedback: r`Atenção! $\frac{120-40}{2}=40\text{ MPa}$ é apenas o cisalhamento máximo **no plano** ($R$). Como $\sigma_1$ e $\sigma_2$ têm o mesmo sinal, o maior círculo em 3D vai de $\sigma_3=0$ até $\sigma_1=120\text{ MPa}$.`,
            },
            {
              label: r`$60\text{ MPa}$`,
              correct: true,
              feedback: r`Exato! Incluindo $\sigma_3=0$, as três tensões principais são $120$, $40$ e $0\text{ MPa}$. O maior diâmetro vai de $0$ a $120$, dando $\tau_{abs}=\frac{120-0}{2}=60\text{ MPa}$.`,
            },
            {
              label: r`$80\text{ MPa}$`,
              feedback: r`Você calculou $\sigma_1-\sigma_2=80\text{ MPa}$, mas o cisalhamento máximo é a **metade** da diferença entre a maior e a menor tensão principal.`,
            },
          ],
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Vasos de pressão e critérios de falha",
      blocks: [
        {
          type: "text",
          text: r`Agora conectamos a análise de tensões ao projeto real: primeiro vemos como a pressão interna gera tensões biaxiais em tanques e tubulações; depois, como comparar um estado multiaxial com a resistência $\sigma_e$ ou $\sigma_u$ medida em um simples ensaio de tração.`,
        },
        {
          type: "formula",
          title: "Vasos de pressão de parede fina (r/t ≥ 10)",
          text: r`Para pressão interna manométrica $p$, raio interno $r$ e espessura $t$: $$\text{Cilindro:}\quad \sigma_c=\frac{pr}{t}\ \text{(circunferencial)},\qquad \sigma_l=\frac{pr}{2t}\ \text{(longitudinal)}.$$ $$\text{Esfera:}\quad \sigma=\frac{pr}{2t}\ \text{em qualquer direção tangente à casca.}$$`,
        },
        {
          type: "intuition",
          title: "Por que tubos e salsichas rasgam ao longo do comprimento?",
          text: r`Imagine cortar um cilindro ao meio longitudinalmente: a pressão empurra uma área projetada $2rL$, mas só existem duas paredes de espessura $t$ segurando ($2tL$), resultando em $\sigma_c=\frac{pr}{t}$. Já num corte transversal, a pressão atua num círculo $\pi r^2$ e toda a borda $2\pi rt$ segura, dando a metade: $\sigma_l=\frac{pr}{2t}$. Como $\sigma_c=2\sigma_l$, a falha sempre abre primeiro no sentido axial (rasgo longitudinal).`,
        },
        {
          type: "compare",
          title: "Qual critério de falha escolher?",
          left: {
            label: "Materiais dúcteis (escoamento: σ_e)",
            tone: "good",
            items: [
              r`**Tresca (cisalhamento máximo):** prevê escoamento quando $\tau_{abs}=\frac{\sigma_e}{2}$. É mais conservador e fácil de checar à mão.`,
              r`**von Mises (energia de distorção):** prevê escoamento quando $\sigma_{VM}=\sigma_e$. Bate melhor com ensaios em aços e alumínios.`,
            ],
          },
          right: {
            label: "Materiais frágeis (fratura: σ_u)",
            tone: "neutral",
            items: [
              r`**Rankine (tensão normal máxima):** falha quando $\max(|\sigma_1|,|\sigma_2|)$ atinge a resistência última $\sigma_u$ (ex.: ferro fundido, cerâmica).`,
              r`**Mohr-Coulomb:** usado quando a resistência à compressão é bem maior que à tração (ex.: concreto, rochas).`,
            ],
          },
        },
        {
          type: "formula",
          title: "Equações de Tresca, von Mises e Hooke generalizada",
          text: r`Em estado plano com tensões principais $\sigma_1,\sigma_2$: $$\text{Tresca:}\quad \max\left(|\sigma_1-\sigma_2|,\,|\sigma_1|,\,|\sigma_2|\right)\le\sigma_e, \qquad \text{von Mises:}\quad \sigma_{VM}=\sqrt{\sigma_1^2-\sigma_1\sigma_2+\sigma_2^2}\le\sigma_e.$$ Para um ponto com uma tensão normal $\sigma$ e um cisalhamento $\tau$ (ex.: eixo sob flexão + torção): $$\sigma_{Tr}=\sqrt{\sigma^2+4\tau^2}\le\sigma_e, \qquad \sigma_{VM}=\sqrt{\sigma^2+3\tau^2}\le\sigma_e.$$ **Lei de Hooke generalizada (estado plano):** $\varepsilon_x=\dfrac{\sigma_x-\nu\sigma_y}{E}$ e $\varepsilon_y=\dfrac{\sigma_y-\nu\sigma_x}{E}$ (o coeficiente de Poisson $\nu$ representa o encolhimento lateral).`,
        },
        {
          type: "checkpoint",
          question: r`Para um mesmo eixo dúctil submetido a flexão ($\sigma$) e torção ($\tau$) combinadas, qual critério é mais conservador (prevê o início do escoamento para cargas menores)?`,
          options: [
            {
              label: r`Tresca ($\sqrt{\sigma^2+4\tau^2}\le\sigma_e$)`,
              correct: true,
              feedback: r`Correto! Como $4\tau^2 > 3\tau^2$ para $\tau\ne0$, a tensão equivalente de Tresca é sempre maior ou igual à de von Mises — portanto Tresca atinge $\sigma_e$ antes, sendo mais conservador.`,
            },
            {
              label: r`von Mises ($\sqrt{\sigma^2+3\tau^2}\le\sigma_e$)`,
              feedback: r`Ao contrário: o fator $3$ em $\sqrt{\sigma^2+3\tau^2}$ gera uma tensão equivalente menor que a de Tresca ($4\tau^2$), logo von Mises tolera uma carga ligeiramente maior antes de prever escoamento.`,
            },
            {
              label: r`Rankine`,
              feedback: r`Rankine é um critério de fratura para materiais **frágeis** (baseado só na maior tensão normal), não para escoamento de metais dúcteis.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$\sigma_x=80$, $\sigma_y=20$, $\tau_{xy}=40$ MPa. Tensões principais?`, r`$\sigma_{med}=50$, $R=\sqrt{30^2+40^2}$.`, [r`$R=50$.`], r`$\sigma_1=100$ MPa, $\sigma_2=0$`),
      ex(r`O que é um plano principal?`, r`Cisalhamento.`, [r`Plano em que $\tau=0$ e $\sigma$ é extrema.`], r`Plano sem cisalhamento`),
      ex(r`Centro e raio do círculo de Mohr.`, r`Média e $R$.`, [r`Centro $\left(\frac{\sigma_x+\sigma_y}{2},0\right)$, raio $R$.`], r`$(\sigma_{med},0)$ e $R$`),
      ex(r`Cisalhamento puro $\tau$. Tensões principais?`, r`$\sigma_{med}=0$.`, [r`$R=\tau$.`], r`$\pm\tau$, a $45^\circ$`),
      ex(r`O que não muda com a rotação dos eixos?`, r`Invariante.`, [r`$\sigma_x+\sigma_y$.`], r`A soma $\sigma_x+\sigma_y$`),
    ],
    [
      ex(r`Ângulo principal para $\sigma_x=80$, $\sigma_y=20$, $\tau_{xy}=40$.`, r`$\tan2\theta_p=\frac{80}{60}$.`, [r`$2\theta_p\approx53{,}1^\circ$.`], r`$\theta_p\approx26{,}6^\circ$`),
      ex(r`$\sigma_x=100$, $\sigma_y=0$, $\tau=0$. Tensões no plano a $45^\circ$.`, r`Use as equações.`, [r`$\sigma=50+50\cos90^\circ=50$; $\tau=-50\sin90^\circ$.`], r`$\sigma=50$ MPa e $\tau=-50$ MPa`),
      ex(r`Cilindro com $p=2$ MPa, $r=500$ mm, $t=10$ mm. Tensões?`, r`$\frac{pr}{t}$ e $\frac{pr}{2t}$.`, [r`$\frac{1000}{10}$ e $\frac{1000}{20}$.`], r`$\sigma_c=100$ MPa, $\sigma_l=50$ MPa`),
      ex(r`$\sigma_1=100$ e $\sigma_2=-50$ MPa. Tensão de von Mises?`, r`$\sqrt{\sigma_1^2-\sigma_1\sigma_2+\sigma_2^2}$.`, [r`$\sqrt{10\,000+5000+2500}$.`], r`$\approx132$ MPa`),
      ex(r`Mesmo estado pela Tresca: tensão equivalente?`, r`$\sigma_1-\sigma_2$ (sinais opostos).`, [r`$100-(-50)$.`], r`$150$ MPa`),
    ],
    [
      ex(r`$\sigma_1=100$ e $\sigma_2=40$ MPa (estado plano). Cisalhamento máximo absoluto?`, r`Inclua $\sigma_3=0$.`, [r`$\frac{100-0}{2}$.`], r`$50$ MPa`),
      ex(r`Eixo com $\sigma=80$ MPa (flexão) e $\tau=30$ MPa (torção). Tensões principais?`, r`$\sigma_{med}=40$, $R=\sqrt{40^2+30^2}$.`, [r`$R=50$.`], r`$90$ MPa e $-10$ MPa`),
      ex(r`$\sigma_x=100$, $\sigma_y=50$ MPa, $\nu=0{,}3$, $E=200$ GPa. $\varepsilon_x$?`, r`Hooke generalizada.`, [r`$\frac{100-15}{200\,000}$.`], r`$4{,}25\times10^{-4}$`),
      ex(r`Vaso esférico com $p=2$ MPa, $r=500$ mm, $t=10$ mm. Tensão?`, r`$\frac{pr}{2t}$.`, [r`$\frac{1000}{20}$.`], r`$50$ MPa`),
      ex(r`Por que tubos e salsichas rasgam no sentido do comprimento?`, r`Compare $\sigma_c$ e $\sigma_l$.`, [r`A tensão circunferencial é o dobro da longitudinal.`], r`$\sigma_c=2\sigma_l$`),
    ],
    [
      ex(r`Mesmo eixo ($\sigma=80$, $\tau=30$). Tensão de von Mises?`, r`$\sqrt{\sigma^2+3\tau^2}$.`, [r`$\sqrt{6400+2700}$.`], r`$\approx95{,}4$ MPa`),
      ex(r`E pela Tresca?`, r`$\sqrt{\sigma^2+4\tau^2}$.`, [r`$\sqrt{6400+3600}$.`], r`$100$ MPa`),
      ex(r`$\sigma_x=50$, $\sigma_y=-10$, $\tau_{xy}=40$ MPa. Tensões principais pelo círculo.`, r`Centro $20$, $R=\sqrt{30^2+40^2}$.`, [r`$20\pm50$.`], r`$70$ MPa e $-30$ MPa`),
      ex(r`Espessura mínima de um cilindro com $p=1{,}5$ MPa, $r=600$ mm e $\sigma_{adm}=120$ MPa.`, r`A circunferencial governa.`, [r`$t=\frac{pr}{\sigma}=\frac{900}{120}$.`], r`$7{,}5$ mm`),
      ex(r`Que critério usar para um ferro fundido?`, r`Frágil.`, [r`Maior tensão normal (Rankine) ou Mohr-Coulomb.`], r`Tensão normal máxima (Rankine)`),
    ],
  ],
  moreTopics: [],
};

export const trelicas: Lesson = {
  slug: "trelicas-e-estruturas-isostaticas",
  title: "Treliças e Estruturas Isostáticas",
  summary: "Classificação de estruturas, reações, métodos dos nós e das seções, vigas e pórticos isostáticos.",
  goals: [
    "Classificar estruturas em hipostáticas, isostáticas e hiperestáticas",
    "Calcular reações de vigas e pórticos isostáticos",
    "Resolver treliças pelo método dos nós e das seções",
    "Identificar barras de força zero",
  ],
  sections: [
    {
      id: "classificacao",
      title: "Classificação",
      blocks: [
        {
          type: "text",
          text: r`Antes de calcular qualquer força numa estrutura, você precisa responder a duas perguntas básicas: *ela fica parada sem desabar?* e *as equações da estática ($\sum F_x=0$, $\sum F_y=0$, $\sum M=0$) dão conta de todas as incógnitas?* Comparando o número de incógnitas com o de equações disponíveis, classificamos qualquer estrutura em três grupos:`,
        },
        {
          type: "list",
          items: [
            r`**Hipostática:** possui menos vínculos que o necessário; não consegue equilibrar cargas quaisquer e se move como um **mecanismo** (instável).`,
            r`**Isostática:** possui o número exato de vínculos bem dispostos; todas as reações e esforços internos saem **apenas das equações de equilíbrio**.`,
            r`**Hiperestática:** possui vínculos em excesso; é estável e mais rígida, mas a estática sozinha não basta (exige equações de deformação).`,
          ],
        },
        {
          type: "formula",
          title: "Contagem em treliças planas e pórticos com rótulas",
          text: r`Numa treliça plana com $b$ barras, $r$ reações de apoio e $n$ nós, cada nó fornece $2$ equações ($\sum F_x=0$ e $\sum F_y=0$), totalizando $2n$ equações para $b+r$ incógnitas: $$b+r=2n\ (\text{isostática}),\qquad b+r>2n\ (\text{hiperestática de grau }b+r-2n),\qquad b+r<2n\ (\text{hipostática}).$$ Em vigas e pórticos, cada **rótula interna** impede momento fletor naquele ponto ($M=0$), dando **$1$ equação extra**. Um **pórtico triarticulado** tem $4$ reações e $3+1=4$ equações; sob carga uniforme $q$, vão $L$ e flecha $f$, o empuxo horizontal nos apoios é $H=\dfrac{qL^2}{8f}$.`,
        },
        {
          type: "warning",
          text: r`A contagem $b+r=2n$ é condição **necessária, mas não suficiente** para isostaticidade! Se um painel ficar sem diagonal (formando um quadrado articulado que entorta) enquanto outro painel ganha barras extras, a soma fecha, mas a estrutura continua sendo um mecanismo local. Sempre confira também a estabilidade geométrica.`,
        },
        {
          type: "checkpoint",
          question: r`Uma treliça plana tem $n=6$ nós, $b=8$ barras e $r=3$ reações de apoio externas. Como ela se classifica?`,
          options: [
            {
              label: r`Hipostática`,
              correct: true,
              feedback: r`Isso! Temos $b+r=8+3=11$ incógnitas para $2n=12$ equações de equilíbrio. Falta pelo menos $1$ barra ou vínculo, logo é um mecanismo.`,
            },
            {
              label: r`Isostática`,
              feedback: r`Para ser isostática com $n=6$ e $r=3$, precisaríamos de $b+3=12$, isto é, $b=9$ barras (e bem arranjadas). Com $8$ barras falta trava.`,
            },
            {
              label: r`Hiperestática de grau 1`,
              feedback: r`Hiperestática de grau $1$ aconteceria se $b+r=13$ (uma incógnita a mais que $2n=12$). Aqui temos uma a menos ($11<12$).`,
            },
          ],
        },
      ],
    },
    {
      id: "trelicas",
      title: "Treliças",
      blocks: [
        {
          type: "text",
          text: r`Pontes, guindastes e coberturas usam treliças porque triângulos formam estruturas leves e rígidas. O modelo de **treliça ideal** parte de três hipóteses simples: (1) todas as barras são retas e ligadas por **rótulas** sem atrito; (2) as cargas são aplicadas **somente nos nós**; (3) o peso próprio das barras é desprezível (ou dividido nos nós). Por causa disso, nenhuma barra sofre flexão — cada barra trabalha exclusivamente com **força axial**: **tração** ou **compressão**.`,
        },
        {
          type: "intuition",
          title: "Tração vs. compressão sem erro de sinal",
          text: r`Pense no que a barra faz com o nó ao ser cortada: uma barra em **tração** funciona como uma corda esticada e **puxa o nó** (seta saindo do nó); uma barra em **compressão** funciona como um pilar escorando e **empurra o nó** (seta entrando no nó). Dica prática: sempre desenhe as incógnitas **saindo do nó** (supondo tração); se a conta der positiva, é tração; se der negativa, é compressão!`,
        },
        {
          type: "recipe",
          title: "Como resolver qualquer treliça isostática",
          steps: [
            r`**Reações externas:** trate a treliça toda como um corpo rígido e ache as reações dos apoios usando $\sum F_x=0$, $\sum F_y=0$ e $\sum M=0$.`,
            r`**Cace barras de força zero antes de fazer conta:** se um nó **sem carga externa** tem só $2$ barras não colineares, as $2$ têm força zero; se tem $3$ barras sendo $2$ colineares (na mesma reta), a $3$ª barra tem força zero.`,
            r`**Método dos nós (para achar todas as barras):** isole um nó que tenha no máximo $2$ barras desconhecidas e aplique $\sum F_x=0$ e $\sum F_y=0$. Vá avançando nó a nó.`,
            r`**Método das seções (para achar barras específicas no meio):** passe um corte dividindo a treliça em duas partes e cortando no máximo $3$ barras. Aplique $\sum M=0$ no ponto onde duas barras cortadas se cruzam — isso elimina as duas na hora e isola a terceira!`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Resolvendo uma treliça triangular pelo método dos nós",
          open: true,
          statement: r`Uma treliça triangular tem apoios em $A(0,0)$ e $C(4,0)$ (em metros) e nó superior $B(2;\,1{,}5)$ carregado com $12\text{ kN}$ para baixo. Calcule as forças nas barras $AB$, $BC$ e $AC$.`,
          understand: r`Como a carga está no centro ($x=2$) e a treliça é simétrica, as reações verticais se dividem igualmente. Em seguida, isolamos o nó $A$ (que tem apenas duas barras: $AB$ e $AC$) usando tração como sentido positivo padrão.`,
          steps: [
            r`**Reações nos apoios:** por simetria, $R_{Ay}=R_{Cy}=\dfrac{12}{2}=6\text{ kN}$ para cima, e não há força horizontal externa ($R_{Ax}=0$).`,
            r`**Geometria da barra $AB$:** de $(0,0)$ até $(2;\,1{,}5)$, o comprimento é $L_{AB}=\sqrt{2^2+1{,}5^2}=\sqrt{6{,}25}=2{,}5\text{ m}$. Logo, $$\sin\alpha=\frac{1{,}5}{2{,}5}=0{,}6, \qquad \cos\alpha=\frac{2}{2{,}5}=0{,}8.$$`,
            r`**Equilíbrio vertical no nó $A$** (supondo $F_{AB}$ e $F_{AC}$ em tração, saindo de $A$): $$\sum F_y=0 \implies 6+F_{AB}\sin\alpha=0 \implies 6+0{,}6F_{AB}=0 \implies F_{AB}=-10\text{ kN}.$$ O sinal negativo mostra que $AB$ está em **compressão** de $10\text{ kN}$.`,
            r`**Equilíbrio horizontal no nó $A$:** $$\sum F_x=0 \implies F_{AC}+F_{AB}\cos\alpha=0 \implies F_{AC}+(-10)(0{,}8)=0 \implies F_{AC}=+8\text{ kN}\ (\text{tração}).$$`,
            r`**Simetria para $BC$:** como a geometria e as cargas são simétricas, $F_{BC}=F_{AB}=10\text{ kN}$ de compressão.`,
          ],
          answer: r`$AB=BC=10\text{ kN}$ (compressão), $AC=8\text{ kN}$ (tração)`,
          takeaway: r`Na maioria das treliças simples com carga para baixo no topo, as barras inclinadas superiores ficam em compressão e a barra da base segura a abertura em tração.`,
        },
        {
          type: "checkpoint",
          question: r`Num nó de treliça **sem carga externa**, chegam exatamente três barras: duas delas são colineares (formam uma linha reta) e a terceira chega inclinada a $45^\circ$. O que podemos garantir sobre a terceira barra?`,
          options: [
            {
              label: r`Ela tem força igual a zero (barra de força zero)`,
              correct: true,
              feedback: r`Perfeito! Se você escrever o equilíbrio na direção perpendicular às duas barras colineares, só a terceira barra tem componente nessa direção — logo essa componente (e a força nela) precisa ser zero.`,
            },
            {
              label: r`Ela absorve metade da força das outras duas`,
              feedback: r`As duas barras colineares não geram componente na direção perpendicular a elas; portanto, não há nada para equilibrar uma força na terceira barra.`,
            },
            {
              label: r`Todas as três barras têm força zero`,
              feedback: r`Não necessariamente: as duas barras colineares podem transmitir uma mesma força axial entre si ao longo da linha reta ($F_1=F_2$). Apenas a terceira é obrigatoriamente nula.`,
            },
          ],
        },
      ],
    },
    {
      id: "vigas",
      title: "Vigas isostáticas",
      blocks: [
        {
          type: "text",
          text: r`Vigas biapoiadas, em balanço (engastadas numa ponta), biapoiadas com balanço e vigas Gerber são isostáticas. Para achar as reações de apoio quando há carga distribuída $q$, você pode substituí-la temporariamente pela sua resultante (área do diagrama de carga) aplicada no centroide — lembrando de voltar à carga distribuída original na hora de traçar os diagramas de esforço cortante e momento fletor. Se uma reação der negativa, isso apenas indica que o sentido real é o oposto ao da seta que você arbitrou.`,
        },
        {
          type: "intuition",
          title: "Treliça como uma viga de alma vazada",
          text: r`Uma treliça horizontal de altura $h$ se comporta como uma grande viga em que o banzo superior faz o papel das fibras comprimidas e o banzo inferior faz o papel das fibras tracionadas. Como eles formam um binário separado pela distância $h$, a força axial no banzo numa seção onde o momento fletor equivalente vale $M$ é aproximadamente $F_{\text{banzo}}\approx\dfrac{M}{h}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Reações numa viga com balanço e carga distribuída",
          open: true,
          statement: r`Uma viga tem apoio fixo em $A$ ($x=0$), apoio móvel em $B$ ($x=4\text{ m}$) e balanço até $C$ ($x=6\text{ m}$). Ela suporta uma carga distribuída uniforme $q=5\text{ kN/m}$ no trecho $AB$ e uma carga concentrada de $10\text{ kN}$ para baixo na ponta $C$. Calcule $R_A$ e $R_B$.`,
          understand: r`Substituímos a carga distribuída em $AB$ por uma resultante equivalente no meio de $AB$ só para achar as reações globais, e tomamos momentos em $A$ para eliminar $R_A$.`,
          steps: [
            r`**Resultante da carga distribuída em $AB$:** a carga tem comprimento $4\text{ m}$, então $Q=5\cdot4=20\text{ kN}$ para baixo, aplicada no ponto médio $x=2\text{ m}$.`,
            r`**Momentos em relação a $A$ ($\sum M_A=0$, anti-horário positivo):** $$R_B\cdot4 - 20\cdot2 - 10\cdot6 = 0 \implies 4R_B = 40+60 = 100 \implies R_B = 25\text{ kN}\ \text{(para cima)}.$$`,
            r`**Equilíbrio vertical ($\sum F_y=0$):** $$R_A + R_B - 20 - 10 = 0 \implies R_A = 30 - 25 = 5\text{ kN}\ \text{(para cima)}.$$`,
          ],
          answer: r`$R_A=5\text{ kN}$ e $R_B=25\text{ kN}$ (ambas para cima)`,
          pitfalls: [
            r`Se a carga na ponta do balanço $C$ fosse muito grande, $R_A$ poderia dar negativa (puxando a viga para baixo, para ela não empinar como uma gangorra).`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quais as hipóteses de uma treliça ideal?`, r`Ligações e cargas.`, [r`Nós articulados, barras retas, cargas só nos nós.`], r`Nós rotulados e cargas nos nós`),
      ex(r`Que esforço existe numa barra de treliça ideal?`, r`Só um.`, [r`Força normal.`], r`Apenas força axial`),
      ex(r`Condição de isostaticidade de uma treliça plana.`, r`Barras, reações, nós.`, [r`$b+r=2n$.`], r`$b+r=2n$`),
      ex(r`Uma barra puxa o nó. Tração ou compressão?`, r`Convenção.`, [r`Barra tracionada puxa os nós.`], r`Tração`),
      ex(r`O que é uma estrutura hipostática?`, r`Faltam vínculos.`, [r`Pode se mover: é um mecanismo.`], r`Um mecanismo, instável`),
    ],
    [
      ex(r`Duas barras a $30^\circ$ da horizontal se encontram no nó superior, com $10$ kN para baixo. Força em cada barra?`, r`$2F\sin30^\circ=10$.`, [r`$F=\frac{10}{2\cdot0{,}5}$.`], r`$10$ kN de compressão`),
      ex(r`$b=7$, $n=5$, $r=3$. Classifique.`, r`$b+r$ e $2n$.`, [r`$10=10$.`], r`Isostática`),
      ex(r`$b=9$, $n=5$, $r=3$. Classifique.`, r`$12$ contra $10$.`, [r`Excesso de $2$.`], r`Hiperestática de grau $2$`),
      ex(r`Treliça biapoiada de vão $6$ m com $12$ kN no nó a $2$ m de $A$. Reações?`, r`Como uma viga.`, [r`$R_B=\frac{24}{6}$; $R_A=12-4$.`], r`$R_A=8$ kN, $R_B=4$ kN`),
      ex(r`Nó sem carga com duas barras não colineares. Forças?`, r`Equilíbrio em duas direções.`, [r`Uma não pode equilibrar a outra.`], r`Ambas nulas`),
    ],
    [
      ex(r`Uma treliça de $2$ m de altura tem, numa seção, momento equivalente de $40$ kN·m. Força no banzo inferior?`, r`$\frac{M}{h}$.`, [r`$\frac{40}{2}$.`], r`$20$ kN de tração`),
      ex(r`Viga com apoios em $x=0$ e $x=4$ m e $10$ kN em $x=6$ m (balanço). Reações?`, r`Momentos em $A$.`, [r`$4R_B=60$, $R_B=15$; $R_A=10-15$.`], r`$R_B=15$ kN para cima, $R_A=5$ kN para baixo`),
      ex(r`Quantas equações tem um pórtico triarticulado?`, r`Equilíbrio mais a rótula.`, [r`$3+1$.`], r`$4$ (para $4$ reações)`),
      ex(r`Nó sem carga com três barras, duas colineares. Força na terceira?`, r`Equilíbrio na direção perpendicular às colineares.`, [r`Só a terceira tem componente nessa direção.`], r`Zero`),
      ex(r`Quando usar o método das seções em vez do dos nós?`, r`Barra no meio da treliça.`, [r`Quando se quer a força em poucas barras longe dos apoios.`], r`Para achar barras específicas diretamente`),
    ],
    [
      ex(r`Apoios em $(0,0)$ e $(4,0)$ e nó $(2;1{,}5)$ com $12$ kN. Forças nas barras?`, r`Barra inclinada de $2{,}5$ m.`, [r`Nó $A$: $0{,}6F=6$; horizontal $0{,}8F$.`], r`Inclinadas: $10$ kN (compressão); base: $8$ kN (tração)`),
      ex(r`Pórtico triarticulado com $q=10$ kN/m, vão $8$ m e flecha $4$ m. Empuxo horizontal?`, r`$\frac{qL^2}{8f}$.`, [r`$\frac{10\cdot64}{32}$.`], r`$20$ kN`),
      ex(r`Viga biapoiada com uma rótula interna. Classifique.`, r`$3$ reações, $4$ equações.`, [r`Faltam vínculos.`], r`Hipostática`),
      ex(r`Viga Gerber: como resolver?`, r`Comece pelo trecho apoiado.`, [r`Resolva primeiro o trecho que se apoia na rótula e passe a reação dela para o resto.`], r`Decompondo nas partes, a partir da apoiada`),
      ex(r`Por que $b+r=2n$ não garante isostaticidade?`, r`Geometria.`, [r`Barras mal arranjadas podem formar um mecanismo em uma parte e excesso em outra.`], r`A disposição pode ser instável`),
    ],
  ],
  moreTopics: [],
};

export const hiperestaticas: Lesson = {
  slug: "estruturas-hiperestaticas",
  title: "Estruturas Hiperestáticas",
  summary: "Grau de hiperestaticidade, método das forças, superposição e casos clássicos de vigas.",
  goals: [
    "Determinar o grau de hiperestaticidade",
    "Resolver vigas pelo método das forças (superposição)",
    "Usar os resultados clássicos de vigas engastadas e contínuas",
    "Entender o método dos deslocamentos e a distribuição de momentos",
  ],
  sections: [
    {
      id: "grau",
      title: "Grau de hiperestaticidade",
      blocks: [
        {
          type: "text",
          text: r`Quando uma estrutura tem mais reações ou esforços internos do que equações de equilíbrio, ela é **hiperestática**. O **grau de hiperestaticidade** ($g$) é exatamente quantas incógnitas sobram: por exemplo, uma viga engastada numa ponta e apoiada na outra tem $4$ reações para $3$ equações da estática, logo $g=4-3=1$. Já uma viga biengastada tem $g=6-3=3$ (ou $g=4-2=2$ quando não há forças axiais relevantes).`,
        },
        {
          type: "compare",
          title: "Por que usar (e quando tomar cuidado com) estruturas hiperestáticas",
          left: {
            label: "Vantagens estruturais",
            tone: "good",
            items: [
              r`**Mais rigidez:** as flechas caem drasticamente em comparação com vigas biapoiadas de mesmo vão.`,
              r`**Momentos fletores menores:** os engastes e apoios contínuos dividem os esforços ao longo da peça.`,
              r`**Redundância e redistribuição:** se um vínculo cede ou plastifica, existem outros caminhos para sustentar a carga.`,
            ],
          },
          right: {
            label: "Desvantagens / efeitos extras",
            tone: "bad",
            items: [
              r`**Recalques de apoio:** se um pilar afunda alguns milímetros, a viga contínua sofre momentos extras fortes.`,
              r`**Variações de temperatura:** como a dilatação é impedida, aquecer uma barra biengastada cria tensão de compressão $\sigma=E\alpha\Delta T$ (numa isostática, ela apenas expande livremente).`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Uma barra de aço biengastada (presa rigidamente nas duas pontas) é aquecida em $40\,^\circ\text{C}$. O que acontece com ela?`,
          options: [
            {
              label: r`Ela apenas se alonga livremente, sem desenvolver tensões internas`,
              feedback: r`Isso só aconteceria se uma das pontas fosse livre (estrutura isostática). Como as duas pontas estão travadas, o alongamento térmico é impedido.`,
            },
            {
              label: r`Surgem tensões internas de compressão ($\sigma=E\alpha\Delta T$)`,
              correct: true,
              feedback: r`Exato! A barra tenta dilatar $\Delta L=\alpha L\Delta T$, mas os engastes empurram ela de volta para o comprimento original, gerando compressão mesmo sem nenhuma carga externa aplicada.`,
            },
          ],
        },
      ],
    },
    {
      id: "forcas",
      title: "Método das forças",
      blocks: [
        {
          type: "intuition",
          title: "De onde vêm as equações que faltam? Da geometria!",
          text: r`Se a estática não consegue descobrir quanto vale a reação de um apoio extra, olhe para o que esse apoio faz fisicamente: ele **impede o deslocamento** naquele ponto. Então a jogada do Método das Forças é simples: retire temporariamente o apoio extra para a viga voltar a ser isostática, veja o quanto ela entorta por causa da carga, e exija que a reação desconhecida empurre a viga exatamente de volta para a posição zero.`,
        },
        {
          type: "recipe",
          title: "Passo a passo do Método das Forças (Superposição)",
          steps: [
            r`**Libere a redundante ($X_1$):** escolha qual reação em excesso será sua incógnita e retire aquele vínculo, obtendo o **sistema principal** isostático.`,
            r`**Calcule o deslocamento das cargas ($\Delta_{10}$):** ache quanto o ponto liberado se move só sob ação das cargas externas.`,
            r`**Calcule o deslocamento da redundante ($\delta_{11}X_1$):** ache quanto o mesmo ponto se move só sob ação da reação desconhecida $X_1$.`,
            r`**Imponha compatibilidade:** some os dois efeitos e iguale ao deslocamento permitido pelo vínculo real (em geral zero): $\Delta_{10}+\delta_{11}X_1=0$. Achou $X_1$, o resto sai pelo equilíbrio comum!`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Dedução da viga engastada-apoiada com carga uniforme",
          open: true,
          statement: r`Uma viga de comprimento $L$ e rigidez $EI$ é engastada em $A$, apoiada em $B$ e carrega uma carga distribuída uniforme $q$ para baixo. Use o Método das Forças para achar $R_B$ e o momento no engaste $M_A$.`,
          understand: r`A estrutura tem grau $1$ (sem forças axiais). Escolhendo $R_B$ como redundante e retirando o apoio em $B$, ficamos com um simples balanço engastado em $A$, cujas flechas já conhecemos.`,
          steps: [
            r`**Retire o apoio $B$ (só carga $q$):** um balanço com carga uniforme $q$ desce na ponta livre de $$\Delta_q=\frac{qL^4}{8EI}\ \text{(para baixo)}.$$`,
            r`**Aplique só a reação $R_B$ para cima na ponta livre:** um balanço com força pontual $R_B$ na ponta sobe de $$\Delta_{R_B}=\frac{R_BL^3}{3EI}\ \text{(para cima)}.$$`,
            r`**Imponha compatibilidade em $B$** (o apoio impede deslocamento vertical, então subida = descida): $$\frac{R_BL^3}{3EI}=\frac{qL^4}{8EI} \implies R_B=\frac{3qL}{8}.$$`,
            r`**Ache as reações em $A$ por equilíbrio comum:** $$\sum F_y=0 \implies R_A=qL-\frac{3qL}{8}=\frac{5qL}{8},$$ $$\sum M_A=0 \implies M_A=\frac{qL^2}{2}-R_B L=\frac{qL^2}{2}-\frac{3qL^2}{8}=\frac{qL^2}{8}.$$`,
          ],
          answer: r`$R_B=\dfrac{3qL}{8}$, $R_A=\dfrac{5qL}{8}$ e $M_A=\dfrac{qL^2}{8}$`,
          takeaway: r`Repare como o engaste carrega a maior parte do peso ($\frac{5}{8}$ contra $\frac{3}{8}$ do apoio simples) e reduz o momento máximo de $\frac{qL^2}{2}$ (balanço livre) para $\frac{qL^2}{8}$!`,
        },
      ],
    },
    {
      id: "casos",
      title: "Casos clássicos e deslocamentos",
      blocks: [
        {
          type: "text",
          text: r`Em provas e projetos, você não precisa reintegrar casos simples toda hora — os resultados clássicos abaixo servem como blocos prontos para combinar cargas por **superposição**. Quando há muitos vãos contínuos ou pórticos com grau alto, fica mais prático usar o **Método dos Deslocamentos (Cross)**, onde as incógnitas passam a ser as rotações dos nós.`,
        },
        {
          type: "formula",
          title: "Resultados clássicos de vigas hiperestáticas",
          text: r`$$\begin{array}{l|l}\textbf{Caso}&\textbf{Reações e momentos principais}\\\hline \text{Engastada-apoiada com }q & R_{\text{apoio}}=\dfrac{3qL}{8},\quad R_{\text{eng}}=\dfrac{5qL}{8},\quad M_{\text{eng}}=\dfrac{qL^2}{8}\\[8pt] \text{Engastada-apoiada com }P\text{ no meio} & R_{\text{apoio}}=\dfrac{5P}{16},\quad M_{\text{eng}}=\dfrac{3PL}{16}\\[8pt] \text{Biengastada com }q & M_{\text{extremos}}=\dfrac{qL^2}{12},\quad M_{\text{meio}}=\dfrac{qL^2}{24}\\[8pt] \text{Biengastada com }P\text{ no meio} & M_{\text{extremos}}=M_{\text{meio}}=\dfrac{PL}{8}\\[8pt] \text{Contínua (2 vãos iguais }L\text{) com }q & R_{\text{ext}}=\dfrac{3qL}{8},\quad R_{\text{central}}=\dfrac{5qL}{4},\quad M_{\text{central}}=\dfrac{qL^2}{8}\end{array}$$`,
        },
        {
          type: "formula",
          title: "Método dos deslocamentos (Processo de Cross)",
          text: r`No processo de Cross, cada barra que chega a um nó rígido tem **rigidez à rotação $k$** e **fator de transmissão (FT)** para a extremidade oposta: $$\text{Outra ponta engastada:}\quad k=\frac{4EI}{L},\quad \text{FT}=\frac{1}{2}.$$ $$\text{Outra ponta rotulada/apoiada:}\quad k=\frac{3EI}{L},\quad \text{FT}=0.$$ Cada barra absorve uma fração $\text{FD}_i=\dfrac{k_i}{\sum k_j}$ do momento desequilibrado no nó.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Distribuição de momentos num nó (Cross)",
          open: true,
          statement: r`Num nó rígido $B$, chegam duas barras de mesmo $EI$ e comprimento $L=4\text{ m}$: a barra $BA$ tem a outra ponta $A$ engastada, e a barra $BC$ tem a outra ponta $C$ apoiada (rotulada). Aplicando-se um momento externo de $14\text{ kN}\cdot\text{m}$ no nó $B$, quanto cada barra absorve e quanto vai para os apoios $A$ e $C$?`,
          understand: r`As duas barras dividem o momento em $B$ proporcionalmente às suas rigidezes $k$. Como $A$ é engastado e $C$ é rotulado, $BA$ é mais rígida que $BC$ e transmite metade do momento adiante.`,
          steps: [
            r`**Calcule as rigidezes em $B$:** $$k_{BA}=\frac{4EI}{4}=EI, \qquad k_{BC}=\frac{3EI}{4}=0{,}75\,EI.$$`,
            r`**Calcule os fatores de distribuição ($\text{FD}$):** $$k_{\text{total}}=1+0{,}75=1{,}75\,EI \implies \text{FD}_{BA}=\frac{1}{1{,}75}=\frac{4}{7}, \qquad \text{FD}_{BC}=\frac{0{,}75}{1{,}75}=\frac{3}{7}.$$`,
            r`**Divida o momento de $14\text{ kN}\cdot\text{m}$:** $$M_{BA}=\frac{4}{7}\cdot14=8\text{ kN}\cdot\text{m}, \qquad M_{BC}=\frac{3}{7}\cdot14=6\text{ kN}\cdot\text{m}.$$`,
            r`**Transmita às outras pontas:** como $A$ é engastada ($\text{FT}=\frac12$), chega em $A$ metade de $8$, isto é, $4\text{ kN}\cdot\text{m}$. Como $C$ é rotulada ($\text{FT}=0$), chega $0$ em $C$.`,
          ],
          answer: r`$M_{BA}=8\text{ kN}\cdot\text{m}$ (transmite $4\text{ kN}\cdot\text{m}$ para $A$); $M_{BC}=6\text{ kN}\cdot\text{m}$ (transmite $0$ para $C$)`,
          takeaway: r`Pontas engastadas "puxam" mais momento para si (fator $4$ contra $3$) e ainda enviam metade do esforço para o apoio distante.`,
        },
        {
          type: "checkpoint",
          question: r`Num nó de um pórtico, uma barra com a outra extremidade **apoiada/rotulada** tem rigidez $\frac{3EI}{L}$. Qual é o fator de transmissão dessa barra para o apoio rotulado?`,
          options: [
            {
              label: r`$\frac12$`,
              feedback: r`$\frac12$ é o fator de transmissão para uma ponta **engastada**. Um apoio rotulado não resiste a momento fletor, então nada é transmitido para lá.`,
            },
            {
              label: r`$0$`,
              correct: true,
              feedback: r`Isso! Uma rótula tem $M=0$ por definição, então o fator de transmissão para ela é sempre $0$.`,
            },
            {
              label: r`$1$`,
              feedback: r`Mesmo numa ponta engastada não passa $100\%$ do momento (passa metade, $\frac12$). Para uma rótula não passa nada ($0$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`O que é uma estrutura hiperestática?`, r`Vínculos.`, [r`Tem mais reações do que equações de equilíbrio.`], r`Vínculos em excesso`),
      ex(r`Grau de uma viga engastada e apoiada.`, r`Reações menos equações.`, [r`$4-3$.`], r`$1$`),
      ex(r`O que é uma redundante?`, r`Método das forças.`, [r`Reação escolhida como incógnita ao liberar o vínculo.`], r`A reação liberada, tratada como incógnita`),
      ex(r`Que equação extra o método das forças usa?`, r`Deslocamento no vínculo.`, [r`Compatibilidade de deslocamentos.`], r`Compatibilidade`),
      ex(r`Uma vantagem das estruturas hiperestáticas.`, r`Caminhos de carga.`, [r`Maior rigidez e redistribuição de esforços.`], r`Mais rigidez e redundância`),
    ],
    [
      ex(r`Engastada-apoiada de $4$ m com $q=10$ kN/m. Reação no apoio e momento no engaste?`, r`$\frac{3qL}{8}$ e $\frac{qL^2}{8}$.`, [r`$\frac{3\cdot40}{8}$ e $\frac{160}{8}$.`], r`$15$ kN e $20$ kN·m`),
      ex(r`Biengastada de $4$ m com $q=10$ kN/m. Momentos?`, r`$\frac{qL^2}{12}$ e $\frac{qL^2}{24}$.`, [r`$\frac{160}{12}$ e $\frac{160}{24}$.`], r`$\approx13{,}3$ kN·m nos extremos e $6{,}7$ no meio`),
      ex(r`Barra axial bi-engastada de $3$ m com $60$ kN a $1$ m de $A$. Reações?`, r`$\frac{Pb}{L}$ e $\frac{Pa}{L}$.`, [r`$\frac{120}{3}$ e $\frac{60}{3}$.`], r`$40$ kN e $20$ kN`),
      ex(r`Viga contínua de dois vãos de $4$ m com $q=10$ kN/m. Reações?`, r`$\frac{3qL}{8}$ e $\frac{5qL}{4}$.`, [r`$15$, $50$, $15$.`], r`$15$ kN, $50$ kN e $15$ kN`),
      ex(r`Grau de uma viga biengastada, ignorando forças axiais.`, r`$4$ reações relevantes.`, [r`$4-2$.`], r`$2$`),
    ],
    [
      ex(r`Engastada-apoiada com $P=16$ kN no meio. Reação no apoio?`, r`$\frac{5P}{16}$.`, [r`$\frac{5\cdot16}{16}$.`], r`$5$ kN`),
      ex(r`Mostre de onde vem $R_B=\frac{3qL}{8}$.`, r`Superposição no balanço.`, [r`$\frac{qL^4}{8EI}=\frac{R_BL^3}{3EI}$.`], r`$R_B=\frac{3qL}{8}$`),
      ex(r`Um apoio de uma viga contínua recalca. O que acontece?`, r`Hiperestática.`, [r`Surgem esforços adicionais, ao contrário de uma isostática.`], r`Aparecem esforços extras`),
      ex(r`Como a simetria ajuda?`, r`Menos incógnitas.`, [r`Reações e esforços simétricos reduzem as redundantes.`], r`Reduz as incógnitas`),
      ex(r`Uma barra biengastada é aquecida. Ela fica tensionada?`, r`Dilatação impedida.`, [r`Sim: $\sigma=E\alpha\Delta T$.`], r`Sim, em compressão`),
    ],
    [
      ex(r`Biengastada de $4$ m com $P=20$ kN no meio. Momentos?`, r`$\frac{PL}{8}$.`, [r`$\frac{80}{8}$.`], r`$10$ kN·m nos extremos e no meio`),
      ex(r`Rigidez à rotação de uma barra com a outra ponta engastada.`, r`Cross.`, [r`$\frac{4EI}{L}$.`], r`$4EI/L$`),
      ex(r`Fator de transmissão para uma ponta engastada.`, r`Cross.`, [r`Metade do momento passa adiante.`], r`$\frac12$`),
      ex(r`Duas barras iguais concorrem num nó rígido com momento de $10$ kN·m, outras pontas engastadas. Quanto cada uma absorve?`, r`Rigidezes iguais.`, [r`Fatores de distribuição $\frac12$.`], r`$5$ kN·m cada`),
      ex(r`Engastada-apoiada com $P$ no meio: momento no engaste.`, r`$M=\frac{PL}{2}-R_BL$ com $R_B=\frac{5P}{16}$.`, [r`$\frac{8PL-5PL}{16}$.`], r`$\frac{3PL}{16}$`),
    ],
  ],
  moreTopics: [],
};

export const linhaElastica: Lesson = {
  slug: "linha-elastica-flambagem-vigas-e-eixos",
  title: "Linha Elástica, Flambagem, Vigas e Eixos",
  summary: "Deflexão de vigas, flambagem de colunas (Euler) e dimensionamento de vigas e eixos.",
  goals: [
    "Obter a linha elástica por integração e usar as flechas clássicas",
    "Calcular a carga crítica de Euler",
    "Dimensionar vigas à flexão",
    "Dimensionar eixos com flexão e torção combinadas",
  ],
  sections: [
    {
      id: "elastica",
      title: "Linha elástica",
      blocks: [
        {
          type: "text",
          text: r`Não basta uma viga suportar as tensões sem quebrar: se ela entortar demais, trinca paredes, emperra portas ou desalinha engrenagens. A curva $v(x)$ que o eixo da viga assume quando flexionada é chamada de **linha elástica**. Calcular $v(x)$ garante que o projeto atende não só à resistência, mas também à **rigidez**.`,
        },
        {
          type: "formula",
          title: "Equação diferencial da linha elástica",
          text: r`$$EI\,\frac{d^2v}{dx^2}=M(x),$$ onde $E$ é o módulo de elasticidade do material, $I$ é o momento de inércia da seção, $EI$ é a **rigidez à flexão**, $v(x)$ é a deflexão vertical, $v'(x)=\theta(x)$ é a inclinação (em radianos) e $M(x)$ é o momento fletor interno.`,
        },
        {
          type: "recipe",
          title: "Como achar a flecha por integração",
          steps: [
            r`Escreva a função do momento fletor $M(x)$ ao longo do trecho.`,
            r`Integre uma vez para obter $EI\,v'(x)$ (aparece a constante $C_1$).`,
            r`Integre uma segunda vez para obter $EI\,v(x)$ (aparece a constante $C_2$).`,
            r`Use as **condições de contorno** para achar $C_1$ e $C_2$: num **apoio simples/pino**, $v=0$; num **engaste**, nem desloca nem gira, ou seja, $v=0$ e $v'=0$.`,
          ],
        },
        {
          type: "formula",
          title: "Flechas clássicas e princípio da superposição",
          text: r`$$\begin{array}{l|l}\textbf{Caso}&\textbf{Flecha e rotação máximas}\\\hline \text{Balanço com }P\text{ na ponta} & v_{max}=\dfrac{PL^3}{3EI},\quad \theta_{max}=\dfrac{PL^2}{2EI}\\[8pt] \text{Balanço com carga uniforme }q & v_{max}=\dfrac{qL^4}{8EI},\quad \theta_{max}=\dfrac{qL^3}{6EI}\\[8pt] \text{Biapoiada com }P\text{ no meio} & v_{max}=\dfrac{PL^3}{48EI}\\[8pt] \text{Biapoiada com carga uniforme }q & v_{max}=\dfrac{5qL^4}{384EI}\end{array}$$ Quando há várias cargas ao mesmo tempo, use a **superposição**: some as flechas de cada carregamento separado. Repare na potência de $L$: $L^3$ ou $L^4$ — dobrar o vão sob carga uniforme multiplica a flecha por $2^4=16$!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Deduzindo a flecha do balanço por integração",
          open: true,
          statement: r`Deduza a rotação e a flecha na ponta livre de uma viga em balanço de comprimento $L$, engastada em $x=0$ e carregada com $P$ para baixo em $x=L$.`,
          understand: r`Cortando a viga numa posição $x$ qualquer (olhando da ponta livre $x=L$ para trás), a força $P$ cria momento negativo $M(x)=-P(L-x)$. Integrando duas vezes a partir do engaste ($x=0$), as constantes somem direto!`,
          steps: [
            r`**Escreva $M(x)$ e a EDO:** $$EI\,v''(x)=-P(L-x)=-PL+Px.$$`,
            r`**Primeira integração (rotação):** $$EI\,v'(x)=-PLx+\frac{Px^2}{2}+C_1.$$ Como em $x=0$ há um engaste, $v'(0)=0 \implies C_1=0$.`,
            r`**Segunda integração (flecha):** $$EI\,v(x)=-\frac{PLx^2}{2}+\frac{Px^3}{6}+C_2.$$ Como no engaste $v(0)=0 \implies C_2=0$.`,
            r`**Avalie na ponta livre ($x=L$):** $$v'(L)=-\frac{PL^2}{EI}+\frac{PL^2}{2EI}=-\frac{PL^2}{2EI}, \qquad v(L)=-\frac{PL^3}{2EI}+\frac{PL^3}{6EI}=-\frac{PL^3}{3EI}.$$`,
          ],
          answer: r`$v(L)=-\dfrac{PL^3}{3EI}$ (para baixo) e $\theta(L)=-\dfrac{PL^2}{2EI}$`,
        },
        {
          type: "warning",
          text: r`O erro mais comum em contas numéricas de flecha é **misturar unidades** ($\text{m}$, $\text{mm}$, $\text{kN}$ e $\text{GPa}$). Regra à prova de falhas: converta tudo para **$\text{N}$ e $\text{mm}$** antes de multiplicar ($1\text{ kN}=10^3\text{ N}$, $1\text{ m}=10^3\text{ mm}$, $1\text{ GPa}=10^3\text{ N/mm}^2$, e para carga distribuída $1\text{ kN/m}=1\text{ N/mm}$). Assim $v$ sai direto em $\text{mm}$.`,
        },
      ],
    },
    {
      id: "flambagem",
      title: "Flambagem",
      blocks: [
        {
          type: "text",
          text: r`Se você apertar uma régua plástica pelas duas pontas, muito antes de o plástico esmagar por compressão ela dá um estalo e entorta para o lado. Essa perda súbita de estabilidade lateral sob compressão axial chama-se **flambagem**, e costuma governar o projeto de pilares e hastes esbeltas.`,
        },
        {
          type: "formula",
          title: "Carga crítica e tensão crítica de Euler",
          text: r`$$P_{cr}=\frac{\pi^2EI}{(KL)^2}, \qquad \sigma_{cr}=\frac{P_{cr}}{A}=\frac{\pi^2E}{(KL/r)^2}.$$ Aqui $r=\sqrt{I/A}$ é o **raio de giração**, $\lambda=\dfrac{KL}{r}$ é o **índice de esbeltez** e $K$ é o fator de comprimento efetivo conforme os apoios: **$K=1$** (biarticulada), **$K=2$** (engastada-livre), **$K=0{,}5$** (biengastada) e **$K\approx0{,}7$** (engastada-articulada).`,
        },
        {
          type: "intuition",
          title: "Por que a coluna sempre flamba no eixo de menor I?",
          text: r`A régua dobra facilmente na direção da espessura fina, nunca no sentido da largura. Na fórmula de Euler, $P_{cr}$ é diretamente proporcional a $I$. Se não houver travamentos laterais específicos, a coluna sempre entorta em torno do eixo com o **menor momento de inércia $I_{min}$** (o lado mais fino da seção).`,
        },
        {
          type: "warning",
          text: r`A fórmula de Euler só vale para colunas **esbeltas**! Se $\sigma_{cr}$ ficar acima da tensão de escoamento $\sigma_e$ do material, a coluna escoa por compressão simples antes de flambar. O critério de validade é $\dfrac{KL}{r}>\pi\sqrt{\dfrac{E}{\sigma_e}}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Carga crítica e checagem de esbeltez",
          open: true,
          statement: r`Uma barra de aço com seção retangular de $40\text{ mm}\times80\text{ mm}$ e comprimento $L=2{,}5\text{ m}$ ($E=200\text{ GPa}$, $\sigma_e=250\text{ MPa}$) é biarticulada ($K=1$). Calcule sua carga crítica de flambagem $P_{cr}$.`,
          understand: r`Primeiro escolhemos o menor momento de inércia $I_{min}$, checamos se a esbeltez está acima do limite de Euler, e então aplicamos a fórmula em $\text{N}$ e $\text{mm}$.`,
          steps: [
            r`**Menor momento de inércia** (eleva ao cubo a menor dimensão, $40\text{ mm}$): $$I_{min}=\frac{80\cdot40^3}{12}=\frac{5\,120\,000}{12}\approx4{,}27\times10^5\text{ mm}^4.$$`,
            r`**Raio de giração e esbeltez:** como $A=40\cdot80=3200\text{ mm}^2$, $$r_{min}=\sqrt{\frac{4{,}27\times10^5}{3200}}\approx11{,}55\text{ mm}, \qquad \lambda=\frac{1\cdot2500}{11{,}55}\approx216{,}5.$$`,
            r`**Checagem do limite de Euler:** $\pi\sqrt{\frac{200\,000}{250}}\approx88{,}9$. Como $216{,}5>88{,}9$, a barra é esbelta e Euler é válido.`,
            r`**Carga crítica de Euler:** $$P_{cr}=\frac{\pi^2\cdot200\,000\cdot4{,}27\times10^5}{2500^2}\approx134\,800\text{ N}\approx134{,}8\text{ kN}.$$`,
          ],
          answer: r`$P_{cr}\approx134{,}8\text{ kN}$`,
        },
        {
          type: "checkpoint",
          question: r`Uma coluna biarticulada ($K=1$) tem carga crítica de Euler $P_{cr}=200\text{ kN}$. Se engastarmos perfeitamente suas duas extremidades ($K=0{,}5$), mantendo o mesmo material, seção e comprimento, qual passa a ser a nova carga crítica?`,
          options: [
            {
              label: r`$400\text{ kN}$`,
              feedback: r`Cuidado: no denominador temos $(KL)^2$, ou seja, o $K$ está **ao quadrado**! Reduzir $K$ à metade divide o denominador por $0{,}5^2=\frac14$.`,
            },
            {
              label: r`$800\text{ kN}$`,
              correct: true,
              feedback: r`Exato! Como $P_{cr}\propto\frac{1}{K^2}$, passar de $K=1$ para $K=0{,}5$ multiplica a carga crítica por $\frac{1}{0{,}5^2}=4$, levando de $200\text{ kN}$ para $800\text{ kN}$.`,
            },
            {
              label: r`$100\text{ kN}$`,
              feedback: r`Engastar as extremidades deixa a coluna mais travada e rígida, nunca mais fraca. O valor de $P_{cr}$ precisa aumentar.`,
            },
          ],
        },
      ],
    },
    {
      id: "projeto",
      title: "Projeto de vigas e eixos",
      blocks: [
        {
          type: "text",
          text: r`Na prática, dimensionar uma viga ou um eixo de transmissão junta tudo o que vimos: momentos fletores, torque, cisalhamento, critérios de falha e deflexão máxima.`,
        },
        {
          type: "recipe",
          title: "Roteiro de dimensionamento de vigas à flexão",
          steps: [
            r`Determine o momento fletor máximo $|M_{max}|$ e o cortante máximo $|V_{max}|$ a partir dos diagramas.`,
            r`Calcule o módulo resistente mínimo exigido pela tensão normal admissível: $W_{min}=\dfrac{|M_{max}|}{\sigma_{adm}}$ (lembrando que $W=I/c$).`,
            r`Selecione um perfil comercial com $W\ge W_{min}$.`,
            r`Verifique se o perfil escolhido também passa na **tensão de cisalhamento** ($\tau_{max}\le\tau_{adm}$) e na **flecha máxima** ($v_{max}\le v_{lim}$, ex.: $L/360$).`,
          ],
        },
        {
          type: "formula",
          title: "Eixos circulares maciços com flexão (M) e torção (T) combinadas",
          text: r`Num eixo circular de diâmetro $d$, a flexão gera $\sigma=\frac{32M}{\pi d^3}$ e o torque gera $\tau=\frac{16T}{\pi d^3}$. Aplicando os critérios de falha dúcteis na fibra mais solicitada: $$\text{Tresca:}\quad \tau_{max}=\frac{16}{\pi d^3}\sqrt{M^2+T^2}\le\tau_{adm} \implies d\ge\left(\frac{16}{\pi\tau_{adm}}\sqrt{M^2+T^2}\right)^{1/3},$$ $$\text{von Mises:}\quad \sigma_{VM}=\frac{32}{\pi d^3}\sqrt{M^2+\frac{3}{4}T^2}\le\sigma_{adm} \implies d\ge\left(\frac{32}{\pi\sigma_{adm}}\sqrt{M^2+\frac{3}{4}T^2}\right)^{1/3}.$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Diâmetro mínimo de um eixo pelo critério de Tresca",
          open: true,
          statement: r`Um eixo circular maciço está sujeito simultaneamente a $M=600\text{ N}\cdot\text{m}$ e $T=800\text{ N}\cdot\text{m}$. Usando o critério de Tresca com $\tau_{adm}=50\text{ MPa}$, qual é o diâmetro mínimo $d$?`,
          understand: r`Basta calcular o momento equivalente $\sqrt{M^2+T^2}$, converter para $\text{N}\cdot\text{mm}$ para casar com $\text{MPa}$ ($\text{N/mm}^2$), e isolar $d^3$.`,
          steps: [
            r`**Calcule o termo combinado:** $$\sqrt{M^2+T^2}=\sqrt{600^2+800^2}=1000\text{ N}\cdot\text{m}=10^6\text{ N}\cdot\text{mm}.$$`,
            r`**Isole $d^3$ na fórmula de Tresca:** $$d^3\ge\frac{16\cdot10^6}{\pi\cdot50}\approx101\,859\text{ mm}^3.$$`,
            r`**Tire a raiz cúbica:** $$d\ge\sqrt[3]{101\,859}\approx46{,}7\text{ mm}.$$`,
          ],
          answer: r`$d_{min}\approx46{,}7\text{ mm}$ (em projeto, adota-se eixo comercial de $48\text{ mm}$ ou $50\text{ mm}$)`,
        },
        {
          type: "checkpoint",
          question: r`Ao dimensionar uma viga de aço, você calculou $W_{min}=M_{max}/\sigma_{adm}$ e escolheu um perfil comercial com $W\ge W_{min}$. O dimensionamento já acabou?`,
          options: [
            {
              label: r`Sim, porque a flexão sempre governa qualquer viga`,
              feedback: r`Nem sempre! Vigas muito curtas e carregadas podem falhar por cisalhamento na alma, e vigas muito longas costumam passar da flecha máxima permitida mesmo estando seguras à tensão.`,
            },
            {
              label: r`Não, ainda é preciso verificar o cisalhamento ($\tau_{max}$) e a flecha ($v_{max}$)`,
              correct: true,
              feedback: r`Correto! O pré-dimensionamento pelo módulo resistente $W$ garante a flexão, mas todo projeto de viga precisa ser conferido quanto ao cortante e à deformação limite.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Equação diferencial da linha elástica.`, r`Momento e curvatura.`, [r`$EIv''=M$.`], r`$EI\,v''=M(x)$`),
      ex(r`Fórmula de Euler.`, r`Comprimento efetivo.`, [r`$\frac{\pi^2EI}{(KL)^2}$.`], r`$P_{cr}=\pi^2EI/(KL)^2$`),
      ex(r`$K$ de uma coluna engastada-livre.`, r`Metade de uma senoide.`, [r`Comprimento efetivo $2L$.`], r`$K=2$`),
      ex(r`Flecha de um balanço com $P$ na ponta.`, r`Caso clássico.`, [r`$\frac{PL^3}{3EI}$.`], r`$PL^3/(3EI)$`),
      ex(r`Em torno de que eixo a coluna flamba?`, r`O mais fraco.`, [r`O de menor momento de inércia.`], r`O de menor $I$`),
    ],
    [
      ex(r`Balanço de $2$ m, $P=2$ kN, $EI=2\times10^{12}$ N·mm². Flecha?`, r`Em N e mm.`, [r`$\frac{2000\cdot8\times10^9}{3\cdot2\times10^{12}}$.`], r`$\approx2{,}67$ mm`),
      ex(r`Biapoiada de $4$ m, $q=10$ kN/m, $EI=10^{13}$ N·mm². Flecha?`, r`$q=10$ N/mm.`, [r`$\frac{5\cdot10\cdot(4000)^4}{384\cdot10^{13}}$.`], r`$\approx3{,}33$ mm`),
      ex(r`Coluna biarticulada de $3$ m, $E=200$ GPa, $I=10^6$ mm⁴. $P_{cr}$?`, r`$K=1$.`, [r`$\frac{\pi^2\cdot200\,000\cdot10^6}{3000^2}$.`], r`$\approx219$ kN`),
      ex(r`A mesma coluna engastada e livre.`, r`$K=2$: divide por $4$.`, [r`$\frac{219}{4}$.`], r`$\approx55$ kN`),
      ex(r`A mesma coluna biengastada.`, r`$K=0{,}5$: multiplica por $4$.`, [r`$4\cdot219$.`], r`$\approx877$ kN`),
    ],
    [
      ex(r`Esbeltez limite de Euler para aço com $E=200$ GPa e $\sigma_e=250$ MPa.`, r`$\pi\sqrt{E/\sigma_e}$.`, [r`$\pi\sqrt{800}$.`], r`$\approx89$`),
      ex(r`Eixo de $40$ mm com $M=300$ N·m e $T=400$ N·m. $\tau_{max}$?`, r`$\sqrt{M^2+T^2}=500$ N·m.`, [r`$\frac{16\cdot5\times10^5}{\pi\cdot64\,000}$.`], r`$\approx39{,}8$ MPa`),
      ex(r`Dobrando o vão de uma biapoiada com carga uniforme, a flecha...`, r`$L^4$.`, [r`$2^4$.`], r`Fica $16$ vezes maior`),
      ex(r`Rotação na ponta de um balanço com $P$.`, r`Caso clássico.`, [r`$\frac{PL^2}{2EI}$.`], r`$PL^2/(2EI)$`),
      ex(r`Raio de giração de uma seção com $I=10^6$ mm⁴ e $A=1000$ mm².`, r`$\sqrt{I/A}$.`, [r`$\sqrt{1000}$.`], r`$\approx31{,}6$ mm`),
    ],
    [
      ex(r`Deduza a flecha do balanço com $P$ na ponta.`, r`$M(x)=-P(L-x)$, $v(0)=v'(0)=0$.`, [r`$EIv'=-P(Lx-\frac{x^2}{2})$; $EIv=-P(\frac{Lx^2}{2}-\frac{x^3}{6})$.`, r`Em $x=L$: $-\frac{PL^3}{3}$.`], r`$v(L)=-\frac{PL^3}{3EI}$`),
      ex(r`Coluna retangular de $50\times100$ mm. Qual $I$ usar?`, r`Menor dimensão ao cubo.`, [r`$\frac{100\cdot50^3}{12}\approx1{,}04\times10^6$ mm⁴.`], r`$I_{min}\approx1{,}04\times10^6$ mm⁴`),
      ex(r`Biapoiada com $P$ no meio e $q$ ao longo do vão. Flecha máxima?`, r`Superposição.`, [r`Ambas máximas no meio.`], r`$\frac{PL^3}{48EI}+\frac{5qL^4}{384EI}$`),
      ex(r`Diâmetro de um eixo com $\sqrt{M^2+T^2}=500$ N·m e $\tau_{adm}=40$ MPa.`, r`$d^3=\frac{16\cdot500\,000}{\pi\cdot40}$.`, [r`$d^3\approx63\,662$.`], r`$d\approx40$ mm`),
      ex(r`Por que colunas curtas não seguem Euler?`, r`Esmagamento.`, [r`A tensão crítica passaria do escoamento: elas escoam antes de flambar.`], r`Escoam antes de flambar`),
    ],
  ],
  moreTopics: [],
};
