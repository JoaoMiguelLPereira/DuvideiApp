import type { Lesson } from "../types";

const r = String.raw;

/** Espelhos e Lentes, da Física da UFMG (Óptica Geométrica). */
export const espelhosELentes: Lesson = {
  slug: "espelhos-e-lentes",
  title: "Espelhos e Lentes",
  summary:
    "Espelhos planos e esféricos, lentes delgadas, a equação de Gauss, aumento linear, vergência e associação de lentes.",
  goals: [
    "usar a equação de Gauss com a convenção de sinais certa",
    "dizer se a imagem é real ou virtual, direita ou invertida, maior ou menor",
    "combinar duas lentes, juntas ou separadas",
  ],
  sections: [
    {
      id: "espelhos",
      title: "Espelhos planos e esféricos",
      blocks: [
        {
          type: "text",
          text: r`No **espelho plano**, a imagem é virtual, direita, do mesmo tamanho e fica tão atrás do espelho quanto o objeto está na frente. Num **espelho esférico** de raio $R$, os raios paralelos ao eixo se encontram (ou parecem se encontrar) no **foco**, a uma distância $f=\frac R2$ do espelho.`,
        },
        {
          type: "formula",
          title: "Equação de Gauss e aumento",
          text: r`$$\frac1s+\frac1{s'}=\frac1f\qquad m=\frac{y'}{y}=-\frac{s'}{s}$$ $s$: distância do objeto; $s'$: distância da imagem; $f$: distância focal.`,
        },
        {
          type: "text",
          text: "**Convenção de sinais**",
        },
        {
          type: "list",
          items: [
            r`$f>0$: espelho **côncavo** (ou lente **convergente**); $f<0$: espelho **convexo** (ou lente **divergente**).`,
            r`$s'>0$: imagem **real** (no espelho, na frente dele; na lente, do outro lado).`,
            r`$s'<0$: imagem **virtual**.`,
            r`$m<0$: imagem **invertida**; $m>0$: **direita**; $|m|>1$: **maior** que o objeto.`,
          ],
        },
        {
          type: "example",
          statement: r`Um objeto está a $30$ cm de um espelho côncavo de foco $10$ cm. Caracterize a imagem.`,
          steps: [
            r`$\frac1{s'}=\frac1{10}-\frac1{30}=\frac2{30}$, então $s'=15$ cm.`,
            r`$m=-\frac{15}{30}=-0{,}5$.`,
          ],
          answer: r`Real, invertida, com metade do tamanho, a $15$ cm do espelho`,
        },
      ],
    },
    {
      id: "lentes",
      title: "Lentes delgadas",
      blocks: [
        {
          type: "text",
          text: r`Uma lente delgada segue a **mesma** equação de Gauss. A diferença é onde fica a imagem real: do **outro lado** da lente, por onde a luz sai.`,
        },
        {
          type: "formula",
          title: "Vergência",
          text: r`$$V=\frac1f\quad(f\text{ em metros, }V\text{ em dioptrias})$$ Lentes **justapostas** (encostadas) somam vergências: $V=V_1+V_2$.`,
        },
        {
          type: "formula",
          title: "Duas lentes separadas",
          text: r`A imagem da primeira lente vira o **objeto** da segunda. Se essa imagem cair **depois** da segunda lente, ela é um objeto virtual ($s_2<0$). O aumento total é $m=m_1m_2$.`,
        },
        {
          type: "warning",
          text: r`Lupa: com o objeto **entre** a lente convergente e o foco ($s<f$), sai $s'<0$. A imagem é virtual, direita e ampliada, e é por isso que a lupa funciona.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Qual é a distância focal de um espelho côncavo de raio $40$ cm?`,
        hint: r`$f=\frac R2$.`,
        steps: [r`$f=\frac{40}2$.`],
        answer: r`$20$ cm`,
      },
      {
        statement: r`Um objeto está a $60$ cm de uma lente convergente de foco $20$ cm. Onde se forma a imagem e qual o aumento?`,
        hint: r`Equação de Gauss.`,
        steps: [r`$\frac1{s'}=\frac1{20}-\frac1{60}=\frac2{60}$, $s'=30$ cm.`, r`$m=-\frac{30}{60}$.`],
        answer: r`$s'=30$ cm (real), $m=-0{,}5$`,
      },
      {
        statement: r`Uma lente tem vergência de $+5$ dioptrias. Qual a distância focal? Ela é convergente ou divergente?`,
        hint: r`$f=\frac1V$ em metros.`,
        steps: [r`$f=\frac15=0{,}2$ m.`],
        answer: r`$20$ cm, convergente`,
      },
    ],
    [
      {
        statement: r`Um objeto está a $30$ cm de um espelho convexo de foco $-15$ cm. Caracterize a imagem.`,
        hint: r`No espelho convexo, $f<0$.`,
        steps: [r`$\frac1{s'}=-\frac1{15}-\frac1{30}=-\frac3{30}$, $s'=-10$ cm.`, r`$m=-\frac{-10}{30}=\frac13$.`],
        answer: r`Virtual, direita, $\frac13$ do tamanho, $10$ cm atrás do espelho`,
      },
      {
        statement: r`Uma lupa de foco $10$ cm observa um inseto a $5$ cm dela. Qual o aumento?`,
        hint: r`O objeto está entre a lente e o foco.`,
        steps: [r`$\frac1{s'}=\frac1{10}-\frac15=-\frac1{10}$, $s'=-10$ cm.`, r`$m=-\frac{-10}5=2$.`],
        answer: r`$m=2$: imagem virtual, direita e com o dobro do tamanho`,
      },
      {
        statement: r`Um objeto está a $20$ cm de uma lente divergente de foco $-20$ cm. Onde fica a imagem?`,
        hint: r`Lente divergente sempre dá imagem virtual de objeto real.`,
        steps: [r`$\frac1{s'}=-\frac1{20}-\frac1{20}=-\frac1{10}$, $s'=-10$ cm.`, r`$m=\frac{10}{20}=0{,}5$.`],
        answer: r`$10$ cm antes da lente, virtual, direita, metade do tamanho`,
      },
    ],
    [
      {
        statement: r`Onde colocar um objeto diante de um espelho côncavo de foco $12$ cm para obter uma imagem real com o dobro do tamanho?`,
        hint: r`Real e ampliada: $m=-2$, ou seja, $s'=2s$.`,
        steps: [r`$\frac1s+\frac1{2s}=\frac3{2s}=\frac1{12}$.`, r`$s=18$ cm e $s'=36$ cm.`],
        answer: r`A $18$ cm do espelho (imagem a $36$ cm)`,
      },
      {
        statement: r`Duas lentes justapostas têm vergências $+4$ di e $-1{,}5$ di. Qual a distância focal do conjunto?`,
        hint: r`Vergências se somam.`,
        steps: [r`$V=4-1{,}5=2{,}5$ di.`, r`$f=\frac1{2{,}5}$ m.`],
        answer: r`$f=0{,}4$ m $=40$ cm (convergente)`,
      },
      {
        statement: r`Um projetor forma numa tela a $3$ m da lente uma imagem $50$ vezes maior que o slide. Qual o foco da lente?`,
        hint: r`Imagem real e invertida: $m=-50$.`,
        steps: [r`$s=\frac{s'}{50}=\frac3{50}=0{,}06$ m.`, r`$\frac1f=\frac1{0{,}06}+\frac13=\frac{50}3+\frac13=17$ di.`],
        answer: r`$f=\frac1{17}$ m $\approx5{,}9$ cm`,
      },
    ],
    [
      {
        statement: r`Duas lentes convergentes, de focos $10$ cm e $20$ cm, estão separadas por $40$ cm. Um objeto está $15$ cm antes da primeira. Caracterize a imagem final.`,
        hint: r`A imagem da primeira lente é o objeto da segunda.`,
        steps: [
          r`Primeira: $\frac1{s_1'}=\frac1{10}-\frac1{15}=\frac1{30}$, $s_1'=30$ cm, $m_1=-2$.`,
          r`Essa imagem fica $40-30=10$ cm antes da segunda: $s_2=10$ cm.`,
          r`Segunda: $\frac1{s_2'}=\frac1{20}-\frac1{10}=-\frac1{20}$, $s_2'=-20$ cm, $m_2=2$.`,
          r`$m=m_1m_2=-4$.`,
        ],
        answer: r`Virtual, $20$ cm antes da segunda lente, invertida e $4$ vezes maior`,
      },
      {
        statement: r`Mostre que, numa lente convergente, a menor distância possível entre um objeto real e sua imagem real é $4f$.`,
        hint: r`Escreva $D=s+s'$ em função de $s$ e minimize.`,
        steps: [
          r`$s'=\frac{sf}{s-f}$, então $D(s)=s+\frac{sf}{s-f}=\frac{s^2}{s-f}$ para $s>f$.`,
          r`$D'(s)=\frac{s(s-2f)}{(s-f)^2}=0$ dá $s=2f$.`,
          r`$D(2f)=\frac{4f^2}{f}=4f$.`,
        ],
        answer: r`Mínimo em $s=s'=2f$, com $D=4f$`,
      },
      {
        statement: r`Um objeto se aproxima de um espelho côncavo de foco $20$ cm, indo de $60$ cm para $30$ cm. O que acontece com a imagem?`,
        hint: r`Calcule $s'$ e $m$ nas duas posições.`,
        steps: [
          r`$s=60$: $\frac1{s'}=\frac1{20}-\frac1{60}=\frac1{30}$, $s'=30$ cm, $m=-0{,}5$.`,
          r`$s=30$: $\frac1{s'}=\frac1{20}-\frac1{30}=\frac1{60}$, $s'=60$ cm, $m=-2$.`,
        ],
        answer: r`A imagem se afasta de $30$ para $60$ cm e cresce de $0{,}5$ para $2$ vezes, sempre real e invertida`,
      },
    ],
  ],
  moreTopics: ["Óptica geométrica", "Refração", "Instrumentos ópticos"],
};

/** Refração em Superfícies Esféricas, da Física da UFMG (Óptica Geométrica). */
export const refracaoEmSuperficiesEsfericas: Lesson = {
  slug: "refracao-em-superficies-esfericas",
  title: "Refração em Superfícies Esféricas",
  summary:
    "Imagem formada por uma superfície esférica entre dois meios, profundidade aparente e a equação dos fabricantes de lentes.",
  goals: [
    "aplicar a equação da superfície refratora esférica com os sinais certos",
    "calcular profundidade aparente",
    "obter o foco de uma lente a partir dos raios e do índice de refração",
  ],
  sections: [
    {
      id: "superficie",
      title: "Uma superfície esférica",
      blocks: [
        {
          type: "formula",
          title: "Superfície refratora",
          text: r`$$\frac{n_1}{s}+\frac{n_2}{s'}=\frac{n_2-n_1}{R}\qquad m=-\frac{n_1\,s'}{n_2\,s}$$ $n_1$: meio de onde a luz vem; $n_2$: meio para onde ela vai.`,
        },
        {
          type: "text",
          text: "**Sinais**",
        },
        {
          type: "list",
          items: [
            r`$R>0$ se o centro de curvatura fica do lado por onde a luz **sai** (superfície convexa vista pelo objeto).`,
            r`$s'>0$: imagem real, no meio $n_2$; $s'<0$: imagem virtual, do lado do objeto.`,
          ],
        },
        {
          type: "example",
          statement: r`Um bastão de vidro ($n=1{,}5$) tem a ponta convexa de raio $5$ cm. Um objeto no ar está a $20$ cm da ponta. Onde fica a imagem?`,
          steps: [
            r`$\frac1{20}+\frac{1{,}5}{s'}=\frac{0{,}5}5=0{,}1$, então $\frac{1{,}5}{s'}=0{,}05$ e $s'=30$ cm.`,
            r`$m=-\frac{1\cdot30}{1{,}5\cdot20}=-1$.`,
          ],
          answer: r`Real, $30$ cm dentro do vidro, invertida e do mesmo tamanho`,
        },
        {
          type: "formula",
          title: "Superfície plana: profundidade aparente",
          text: r`Com $R\to\infty$: $s'=-\frac{n_2}{n_1}s$. Olhando de fora da água ($n_1=1{,}33$, $n_2=1$), o fundo parece estar a $\frac{1}{1{,}33}\approx0{,}75$ da profundidade real.`,
        },
      ],
    },
    {
      id: "fabricantes",
      title: "Duas superfícies: a lente",
      blocks: [
        {
          type: "text",
          text: r`Uma lente delgada são duas superfícies seguidas: a imagem da primeira é o objeto da segunda. Somando as duas equações (com espessura desprezível), os termos do meio se cancelam.`,
        },
        {
          type: "formula",
          title: "Equação dos fabricantes de lentes",
          text: r`$$\frac1f=\left(\frac{n_{lente}}{n_{meio}}-1\right)\left(\frac1{R_1}-\frac1{R_2}\right)$$ $R_1$ é a face por onde a luz entra e $R_2$, a face por onde sai.`,
        },
        {
          type: "warning",
          text: r`Uma lente biconvexa só é convergente se $n_{lente}>n_{meio}$. Se o meio for mais refringente (bolha de ar dentro d'água), ela **diverge**.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Um peixe está a $1{,}33$ m de profundidade. Visto de cima, a que profundidade ele parece estar? ($n_{água}=1{,}33$)`,
        hint: r`Superfície plana: $s'=-\frac{n_2}{n_1}s$.`,
        steps: [r`$s'=-\frac1{1{,}33}\cdot1{,}33=-1$ m.`],
        answer: r`A $1$ m de profundidade`,
      },
      {
        statement: r`Uma lente biconvexa de vidro ($n=1{,}5$), com $R_1=10$ cm e $R_2=-10$ cm, está no ar. Qual o foco?`,
        hint: r`Equação dos fabricantes.`,
        steps: [r`$\frac1f=0{,}5\left(\frac1{10}+\frac1{10}\right)=0{,}1$.`],
        answer: r`$f=10$ cm`,
      },
      {
        statement: r`Uma superfície côncava, vista pelo lado de onde vem a luz, tem $R$ positivo ou negativo?`,
        hint: r`Onde fica o centro de curvatura?`,
        steps: [r`O centro fica do lado de onde a luz vem, não do lado por onde sai.`],
        answer: r`Negativo`,
      },
    ],
    [
      {
        statement: r`No bastão de vidro do exemplo ($n=1{,}5$, $R=5$ cm), o objeto está agora a $5$ cm da ponta. Caracterize a imagem.`,
        hint: r`Mesma equação, outro $s$.`,
        steps: [r`$\frac15+\frac{1{,}5}{s'}=0{,}1$, então $\frac{1{,}5}{s'}=-0{,}1$ e $s'=-15$ cm.`, r`$m=-\frac{1\cdot(-15)}{1{,}5\cdot5}=2$.`],
        answer: r`Virtual, $15$ cm antes da ponta (no ar), direita e com o dobro do tamanho`,
      },
      {
        statement: r`Uma lente plano-convexa ($n=1{,}5$) tem a face plana voltada para o objeto e a curva com $R_2=-15$ cm. Qual o foco no ar?`,
        hint: r`Face plana: $\frac1{R_1}=0$.`,
        steps: [r`$\frac1f=0{,}5\left(0+\frac1{15}\right)=\frac1{30}$.`],
        answer: r`$f=30$ cm`,
      },
      {
        statement: r`No bastão do exemplo ($n=1{,}5$, $R=5$ cm), a que distância deve estar o objeto para a imagem ir ao infinito?`,
        hint: r`$s'\to\infty$ zera o termo $\frac{n_2}{s'}$.`,
        steps: [r`$\frac1s=\frac{0{,}5}5$, então $s=10$ cm.`],
        answer: r`$10$ cm (o foco do lado do ar)`,
      },
    ],
    [
      {
        statement: r`Uma lente biconvexa de vidro ($n=1{,}5$, $R_1=20$ cm, $R_2=-20$ cm) tem foco de $20$ cm no ar. Qual o foco dentro d'água ($n=1{,}33$)?`,
        hint: r`Troque $n_{meio}$.`,
        steps: [r`$\frac{1{,}5}{1{,}33}-1\approx0{,}128$.`, r`$\frac1f=0{,}128\cdot\frac2{20}\approx0{,}0128$.`],
        answer: r`$f\approx78$ cm: a lente fica bem mais fraca`,
      },
      {
        statement: r`Um peixe está no centro de um aquário esférico de raio $15$ cm ($n=1{,}33$, despreze o vidro). Onde ele parece estar, visto de fora?`,
        hint: r`A luz vai da água ($n_1=1{,}33$) para o ar; o centro de curvatura fica do lado da água, então $R=-15$ cm.`,
        steps: [
          r`$\frac{1{,}33}{15}+\frac1{s'}=\frac{1-1{,}33}{-15}$, então $\frac1{s'}=\frac{0{,}33-1{,}33}{15}=-\frac1{15}$ e $s'=-15$ cm.`,
          r`$m=-\frac{1{,}33\cdot(-15)}{1\cdot15}=1{,}33$.`,
        ],
        answer: r`No próprio centro, mas $1{,}33$ vez maior`,
      },
      {
        statement: r`Uma lente bicôncava de vidro ($n=1{,}5$) tem $R_1=-12$ cm e $R_2=12$ cm. Qual o foco no ar?`,
        hint: r`Equação dos fabricantes; preste atenção nos sinais.`,
        steps: [r`$\frac1f=0{,}5\left(-\frac1{12}-\frac1{12}\right)=-\frac1{12}$.`],
        answer: r`$f=-12$ cm (divergente)`,
      },
    ],
    [
      {
        statement: r`Deduza a equação dos fabricantes a partir de duas superfícies esféricas, para uma lente delgada de índice $n$ no ar.`,
        hint: r`A imagem $s_1'$ da primeira face é objeto virtual da segunda: $s_2=-s_1'$.`,
        steps: [
          r`Primeira face: $\frac1{s}+\frac{n}{s_1'}=\frac{n-1}{R_1}$.`,
          r`Segunda face: $\frac{n}{-s_1'}+\frac1{s'}=\frac{1-n}{R_2}$.`,
          r`Somando, os termos em $s_1'$ se cancelam: $\frac1s+\frac1{s'}=(n-1)\left(\frac1{R_1}-\frac1{R_2}\right)$.`,
        ],
        answer: r`$\dfrac1f=(n-1)\left(\dfrac1{R_1}-\dfrac1{R_2}\right)$`,
      },
      {
        statement: r`Uma bola de vidro maciça ($n=1{,}5$) de raio $2$ cm recebe raios paralelos. Onde eles se concentram?`,
        hint: r`Duas superfícies. Na primeira, $s=\infty$.`,
        steps: [
          r`Primeira face ($R=2$): $\frac{1{,}5}{s_1'}=\frac{0{,}5}2$, $s_1'=6$ cm, ou seja, $2$ cm além da face de trás.`,
          r`Segunda face: objeto virtual, $s_2=-2$ cm; $R=-2$ cm; $\frac{1{,}5}{-2}+\frac1{s'}=\frac{-0{,}5}{-2}$.`,
          r`$\frac1{s'}=0{,}25+0{,}75=1$, então $s'=1$ cm.`,
        ],
        answer: r`$1$ cm depois da face de trás ($3$ cm do centro)`,
      },
      {
        statement: r`Uma bolha de ar com forma de lente biconvexa ($R_1=10$ cm, $R_2=-10$ cm) está dentro d'água ($n=1{,}33$). Ela converge ou diverge a luz? Qual o foco?`,
        hint: r`Aqui $n_{lente}=1$ e $n_{meio}=1{,}33$.`,
        steps: [r`$\frac1{1{,}33}-1\approx-0{,}248$.`, r`$\frac1f=-0{,}248\cdot0{,}2\approx-0{,}0496$.`],
        answer: r`Diverge, com $f\approx-20$ cm`,
      },
    ],
  ],
  moreTopics: ["Óptica geométrica", "Índice de refração", "Lentes"],
};
