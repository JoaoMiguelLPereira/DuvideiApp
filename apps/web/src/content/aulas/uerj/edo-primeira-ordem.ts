import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas de EDO de 1ª ordem escritas para Equações Diferenciais Ordinárias da
 * UERJ: modelagem, outras EDOs (exatas, homogêneas, Bernoulli) e aplicações.
 */

export const modelagensDeEdo: Lesson = {
  slug: "modelagens-de-edo-de-1a-ordem",
  title: "Modelagens de EDO de 1ª Ordem",
  summary:
    "Transformar uma situação em equação diferencial: crescimento, decaimento, resfriamento, misturas e o modelo logístico.",
  goals: [
    "traduzir taxas de variação em equações diferenciais",
    "montar e resolver modelos de crescimento, resfriamento e mistura",
    "interpretar o comportamento da solução a longo prazo",
  ],
  sections: [
    {
      id: "traduzir",
      title: "De palavras para equações",
      blocks: [
        {
          type: "text",
          text: r`Modelar é escrever **como a quantidade muda**: "a taxa de variação de $y$" é $\frac{dy}{dt}$, "proporcional a" vira uma constante $k$, e "o que entra menos o que sai" vira uma diferença.`,
        },
        {
          type: "formula",
          title: "Os modelos clássicos",
          text: r`$$\underbrace{\frac{dP}{dt}=kP}_{\text{crescimento/decaimento}}\qquad\underbrace{\frac{dT}{dt}=-k\,(T-T_a)}_{\text{resfriamento de Newton}}\qquad\underbrace{\frac{dP}{dt}=kP\left(1-\frac PK\right)}_{\text{logístico}}$$ Soluções: $P=P_0e^{kt}$; $T=T_a+(T_0-T_a)e^{-kt}$; $P=\dfrac{K}{1+\left(\frac K{P_0}-1\right)e^{-kt}}$.`,
        },
      ],
    },
    {
      id: "mistura",
      title: "Problemas de mistura",
      blocks: [
        {
          type: "formula",
          title: "Taxa de entrada menos taxa de saída",
          text: r`$$\frac{dQ}{dt}=\underbrace{c_{\text{in}}\,r_{\text{in}}}_{\text{entra}}-\underbrace{\frac{Q}{V(t)}\,r_{\text{out}}}_{\text{sai}}$$ $Q$ é a quantidade de soluto, $V(t)$ o volume no tanque e $\frac QV$ a concentração que sai.`,
        },
        {
          type: "example",
          statement: r`Um tanque tem $100$ L de água com $10$ kg de sal. Entra salmoura com $0{,}2$ kg/L a $5$ L/min e sai mistura a $5$ L/min. Ache $Q(t)$.`,
          steps: [
            r`$Q'=0{,}2\cdot5-\dfrac{Q}{100}\cdot5=1-\dfrac Q{20}$.`,
            r`Equilíbrio $Q=20$; a solução é $Q=20+Ce^{-t/20}$, e $Q(0)=10$ dá $C=-10$.`,
          ],
          answer: r`$Q(t)=20-10e^{-t/20}$, tendendo a $20$ kg`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Uma população cresce a uma taxa proporcional ao seu tamanho. Escreva e resolva a EDO.`,
        hint: r`"Proporcional ao tamanho": $P'=kP$.`,
        steps: [r`Separando, $P=P_0e^{kt}$.`],
        answer: r`$P'=kP$, $P(t)=P_0e^{kt}$`,
      },
      {
        statement: r`Um tanque tem $100$ L de água com sal. Entra água pura a $5$ L/min e sai mistura a $5$ L/min. Escreva a EDO para a quantidade de sal $Q$.`,
        hint: r`Não entra sal; sai $\frac Q{100}\cdot5$.`,
        steps: [r`$Q'=-\dfrac Q{20}$.`],
        answer: r`$Q'=-\dfrac{Q}{20}$`,
      },
      {
        statement: r`Escreva a lei do resfriamento de Newton para uma xícara a $T$ graus numa sala a $25^\circ$C.`,
        hint: r`A taxa é proporcional à diferença de temperatura.`,
        steps: [r`$T'=-k(T-25)$, com $k>0$.`],
        answer: r`$\dfrac{dT}{dt}=-k(T-25)$`,
      },
    ],
    [
      {
        statement: r`Uma cultura começa com $100$ bactérias e dobra a cada $3$ horas. Quantas há após $9$ horas?`,
        hint: r`$P=100\cdot2^{t/3}$.`,
        steps: [r`$9$ horas são $3$ dobras: $100\cdot8$.`],
        answer: r`$800$`,
      },
      {
        statement: r`O carbono-14 tem meia-vida de $5730$ anos. Que fração resta depois de $11460$ anos? Quanto vale $k$?`,
        hint: r`São duas meias-vidas.`,
        steps: [
          r`$\frac12\cdot\frac12=\frac14$.`,
          r`$e^{-5730k}=\frac12$ dá $k=\dfrac{\ln2}{5730}\approx1{,}21\cdot10^{-4}$ por ano.`,
        ],
        answer: r`$\frac14$; $k=\frac{\ln2}{5730}$`,
      },
      {
        statement: r`Um café a $90^\circ$C, numa sala a $20^\circ$C, está a $60^\circ$C depois de $10$ min. Qual a temperatura aos $20$ min?`,
        hint: r`$T=20+70e^{-kt}$; ache $e^{-10k}$.`,
        steps: [
          r`$60=20+70e^{-10k}$: $e^{-10k}=\frac47$.`,
          r`$T(20)=20+70\left(\frac47\right)^2=20+\frac{160}7$.`,
        ],
        answer: r`$\approx42{,}9^\circ$C`,
      },
    ],
    [
      {
        statement: r`Resolva $P'=0{,}5\,P\left(1-\frac P{1000}\right)$ com $P(0)=100$. Para quanto $P$ tende?`,
        hint: r`Use a fórmula da logística com $K=1000$.`,
        steps: [r`$\frac K{P_0}-1=9$: $P=\dfrac{1000}{1+9e^{-0{,}5t}}$.`],
        answer: r`$P(t)=\dfrac{1000}{1+9e^{-0{,}5t}}$, tendendo a $1000$`,
      },
      {
        statement: r`Um corpo de massa $1$ kg cai com resistência do ar proporcional à velocidade: $v'=10-2v$, $v(0)=0$. Ache $v(t)$ e a velocidade terminal.`,
        hint: r`Equilíbrio $v=5$.`,
        steps: [r`$v=5+Ce^{-2t}$ e $v(0)=0$ dá $C=-5$.`],
        answer: r`$v=5(1-e^{-2t})$; terminal $5$ m/s`,
      },
      {
        statement: r`Na logística $P=\dfrac{1000}{1+9e^{-0{,}5t}}$, quando a população chega a $500$?`,
        hint: r`$1+9e^{-0{,}5t}=2$.`,
        steps: [r`$e^{-0{,}5t}=\frac19$: $t=2\ln9$.`],
        answer: r`$t=2\ln9\approx4{,}4$`,
      },
    ],
    [
      {
        statement: r`No problema do café ($90^\circ$C, sala $20^\circ$C, $60^\circ$C aos $10$ min), quando ele chega a $30^\circ$C?`,
        hint: r`$e^{-kt}=\frac17$ e $e^{-10k}=\frac47$.`,
        steps: [
          r`$k=\dfrac{\ln(7/4)}{10}$.`,
          r`$t=\dfrac{\ln7}{k}=\dfrac{10\ln7}{\ln(7/4)}\approx\dfrac{19{,}46}{0{,}560}$.`,
        ],
        answer: r`$\approx34{,}8$ min`,
      },
      {
        statement: r`Um tanque começa com $100$ L de água pura. Entra salmoura de $0{,}1$ kg/L a $3$ L/min e sai mistura a $2$ L/min. Quanto sal há quando o volume é $200$ L?`,
        understand: r`O volume muda: $V=100+t$. A EDO fica linear com coeficiente variável.`,
        hint: r`$Q'+\dfrac{2Q}{100+t}=0{,}3$; fator integrante $(100+t)^2$.`,
        steps: [
          r`$\big((100+t)^2Q\big)'=0{,}3(100+t)^2$, então $(100+t)^2Q=0{,}1(100+t)^3+C$.`,
          r`$Q(0)=0$: $C=-0{,}1\cdot10^6=-10^5$. Logo $Q=0{,}1(100+t)-\dfrac{10^5}{(100+t)^2}$.`,
          r`$V=200$ em $t=100$: $Q=20-\dfrac{10^5}{4\cdot10^4}=20-2{,}5$.`,
        ],
        answer: r`$17{,}5$ kg`,
        pitfalls: [r`Usar $V=100$ fixo: entra mais do que sai, então o volume cresce.`],
      },
      {
        statement: r`Uma notícia se espalha numa cidade de $N$ pessoas com taxa proporcional ao produto de quem sabe ($y$) e quem não sabe. Escreva a EDO e diga que modelo é.`,
        hint: r`Quem não sabe: $N-y$.`,
        steps: [r`$y'=k\,y\,(N-y)=kN\,y\left(1-\frac yN\right)$.`],
        answer: r`$y'=ky(N-y)$: logística com capacidade $N$`,
      },
    ],
  ],
  moreTopics: ["Modelagem", "Equações diferenciais", "Crescimento exponencial"],
};

export const outrasEdosDePrimeiraOrdem: Lesson = {
  slug: "outras-edos-de-1a-ordem",
  title: "Outras EDO's de 1ª Ordem",
  summary:
    "Equações exatas, homogêneas e de Bernoulli: quando não é separável nem linear, uma troca certa resolve.",
  goals: [
    "reconhecer e resolver equações exatas",
    "resolver equações homogêneas com y = vx",
    "resolver equações de Bernoulli com v = y^(1−n)",
  ],
  sections: [
    {
      id: "exatas",
      title: "Equações exatas",
      blocks: [
        {
          type: "formula",
          title: "M dx + N dy = 0",
          text: r`É **exata** quando $M_y=N_x$. Então existe $F$ com $F_x=M$ e $F_y=N$, e a solução é $$F(x,y)=C.$$ Para achar $F$: integre $M$ em $x$, derive o resultado em $y$ e compare com $N$.`,
        },
        {
          type: "example",
          statement: r`Resolva $(2x+y)\,dx+(x+2y)\,dy=0$.`,
          steps: [
            r`$M_y=1=N_x$: exata.`,
            r`$F=\int(2x+y)\,dx=x^2+xy+g(y)$; $F_y=x+g'(y)=x+2y$, então $g=y^2$.`,
          ],
          answer: r`$x^2+xy+y^2=C$`,
        },
        {
          type: "text",
          text: r`Se não for exata, às vezes um **fator integrante** $\mu(x)$ conserta: funciona quando $\dfrac{M_y-N_x}{N}$ depende só de $x$, e então $\mu=e^{\int\frac{M_y-N_x}{N}dx}$.`,
        },
      ],
    },
    {
      id: "homogeneas-bernoulli",
      title: "Homogêneas e Bernoulli",
      blocks: [
        {
          type: "formula",
          title: "Homogênea: y' = f(y/x)",
          text: r`Troque $y=vx$, $y'=v+xv'$. A equação vira separável em $v$ e $x$: $$x\,v'=f(v)-v.$$`,
        },
        {
          type: "formula",
          title: "Bernoulli: y' + p(x) y = q(x) yⁿ",
          text: r`Com $v=y^{1-n}$, a equação vira **linear** em $v$: $$v'+(1-n)\,p\,v=(1-n)\,q.$$`,
        },
        {
          type: "warning",
          text: r`"Homogênea" aqui (tudo depende de $\frac yx$) é outra coisa que a "homogênea" das lineares (lado direito zero). O nome é o mesmo; a ideia não.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`$(3x^2+2y)\,dx+(2x+2y)\,dy=0$ é exata? Resolva.`,
        hint: r`$M_y=2$, $N_x=2$.`,
        steps: [
          r`Exata. $F=x^3+2xy+g(y)$; $F_y=2x+g'=2x+2y$, $g=y^2$.`,
        ],
        answer: r`$x^3+2xy+y^2=C$`,
      },
      {
        statement: r`Classifique $y'+y=x\,y^3$.`,
        hint: r`Compare com $y'+py=qy^n$.`,
        steps: [r`É Bernoulli com $n=3$, $p=1$, $q=x$.`],
        answer: r`Bernoulli ($n=3$)`,
      },
      {
        statement: r`Resolva a homogênea $y'=\dfrac{x+y}{x}$.`,
        hint: r`$y'=1+\frac yx$; troque $y=vx$.`,
        steps: [r`$v+xv'=1+v$: $v'=\frac1x$, $v=\ln|x|+C$.`],
        answer: r`$y=x\ln|x|+Cx$`,
      },
    ],
    [
      {
        statement: r`Resolva $y'=y-y^2$ como Bernoulli.`,
        hint: r`$n=2$, $v=\frac1y$.`,
        steps: [
          r`$v'=-\dfrac{y'}{y^2}=-\dfrac1y+1=-v+1$.`,
          r`$v'+v=1$: $v=1+Ce^{-x}$.`,
        ],
        answer: r`$y=\dfrac1{1+Ce^{-x}}$`,
      },
      {
        statement: r`Resolva a homogênea $y'=\dfrac yx+\dfrac xy$.`,
        hint: r`Com $y=vx$: $xv'=\frac1v$.`,
        steps: [r`$v\,dv=\frac{dx}x$: $\frac{v^2}2=\ln|x|+C$.`],
        answer: r`$y^2=2x^2\ln|x|+Cx^2$`,
      },
      {
        statement: r`Resolva $(y\,e^{xy})\,dx+(x\,e^{xy}+2y)\,dy=0$ com $y(0)=1$.`,
        hint: r`Confira $M_y=N_x$.`,
        steps: [
          r`$M_y=e^{xy}+xy\,e^{xy}=N_x$: exata.`,
          r`$F=e^{xy}+g(y)$; $F_y=xe^{xy}+g'=xe^{xy}+2y$: $g=y^2$.`,
          r`$F(0,1)=1+1=2$.`,
        ],
        answer: r`$e^{xy}+y^2=2$`,
      },
    ],
    [
      {
        statement: r`Resolva $y'+\dfrac yx=x\,y^2$ ($x>0$).`,
        hint: r`Bernoulli com $n=2$: $v=\frac1y$.`,
        steps: [
          r`$v'=-\dfrac{y'}{y^2}=-x+\dfrac{1}{xy}=-x+\dfrac vx$, ou $v'-\dfrac vx=-x$.`,
          r`Fator integrante $\frac1x$: $\left(\frac vx\right)'=-1$, $v=-x^2+Cx$.`,
        ],
        answer: r`$y=\dfrac1{Cx-x^2}$`,
      },
      {
        statement: r`Resolva $xy'=y+x\,e^{-y/x}$.`,
        hint: r`$y'=v+e^{-v}$ com $v=\frac yx$.`,
        steps: [
          r`$xv'=e^{-v}$: $e^v\,dv=\frac{dx}x$.`,
          r`$e^v=\ln|x|+C$, $v=\ln(\ln|x|+C)$.`,
        ],
        answer: r`$y=x\ln\big(\ln|x|+C\big)$`,
      },
      {
        statement: r`Mostre que $(x^2+y^2+x)\,dx+xy\,dy=0$ não é exata e ache um fator integrante $\mu(x)$.`,
        hint: r`$\frac{M_y-N_x}{N}$.`,
        steps: [
          r`$M_y=2y$, $N_x=y$: não é exata.`,
          r`$\dfrac{2y-y}{xy}=\dfrac1x$: $\mu=e^{\ln x}=x$.`,
        ],
        answer: r`$\mu(x)=x$`,
      },
    ],
    [
      {
        statement: r`Termine o exercício anterior: resolva $(x^3+xy^2+x^2)\,dx+x^2y\,dy=0$.`,
        hint: r`Agora é exata.`,
        steps: [
          r`$M_y=2xy=N_x$. $F=\int x^2y\,dy=\frac{x^2y^2}2+h(x)$.`,
          r`$F_x=xy^2+h'=x^3+xy^2+x^2$: $h=\frac{x^4}4+\frac{x^3}3$.`,
        ],
        answer: r`$\dfrac{x^4}4+\dfrac{x^2y^2}2+\dfrac{x^3}3=C$`,
      },
      {
        statement: r`Resolva $y'=y+y^3$.`,
        hint: r`Bernoulli com $n=3$: $v=y^{-2}$.`,
        steps: [
          r`$v'=-2y^{-3}y'=-2y^{-2}-2=-2v-2$.`,
          r`$v'+2v=-2$: $v=-1+Ce^{-2x}$.`,
        ],
        answer: r`$y^2=\dfrac1{Ce^{-2x}-1}$`,
      },
      {
        statement: r`Mostre que, numa equação exata, as soluções são curvas de nível de $F$.`,
        hint: r`Derive $F(x,y(x))$.`,
        steps: [r`$\frac{d}{dx}F(x,y(x))=F_x+F_yy'=M+Ny'=0$: $F$ é constante ao longo da solução.`],
        answer: r`$F(x,y(x))=C$`,
      },
    ],
  ],
  moreTopics: ["Equações exatas", "Equação de Bernoulli", "EDO homogênea"],
};

export const aplicacaoDeEdosDePrimeiraOrdem: Lesson = {
  slug: "aplicacao-de-edos-de-1a-ordem",
  title: "Aplicação de EDO's de 1ª Ordem",
  summary:
    "Circuitos RL e RC, juros e empréstimos, trajetórias ortogonais, escoamento de tanques e outras aplicações.",
  goals: [
    "resolver circuitos RL e RC",
    "achar trajetórias ortogonais de uma família de curvas",
    "aplicar EDOs a finanças e a problemas de saúde",
  ],
  sections: [
    {
      id: "circuitos",
      title: "Circuitos e finanças",
      blocks: [
        {
          type: "formula",
          title: "Circuitos RL e RC com fonte constante E",
          text: r`$$L\,i'+R\,i=E\ \Rightarrow\ i=\frac ER\left(1-e^{-Rt/L}\right)\qquad R\,q'+\frac qC=E\ \Rightarrow\ q=CE\left(1-e^{-t/RC}\right)$$ (partindo de $i(0)=0$ e $q(0)=0$). $\frac LR$ e $RC$ são as **constantes de tempo**.`,
        },
        {
          type: "formula",
          title: "Saldo com juros contínuos e pagamentos",
          text: r`$$B'=rB-p\ \Rightarrow\ B(t)=\frac pr+\left(B_0-\frac pr\right)e^{rt}$$`,
        },
      ],
    },
    {
      id: "ortogonais",
      title: "Trajetórias ortogonais",
      blocks: [
        {
          type: "text",
          text: r`Duas famílias são **ortogonais** quando cada curva de uma corta as da outra em ângulo reto, como linhas de campo e equipotenciais. Roteiro: derive a família, elimine a constante para ter $y'=f(x,y)$, e resolva $y'=-\dfrac1{f(x,y)}$.`,
        },
        {
          type: "example",
          statement: r`Ache as trajetórias ortogonais das parábolas $y=cx^2$.`,
          steps: [
            r`$y'=2cx$ e $c=\frac y{x^2}$: $y'=\dfrac{2y}x$.`,
            r`Ortogonais: $y'=-\dfrac x{2y}$, ou $2y\,dy=-x\,dx$: $y^2=-\frac{x^2}2+k$.`,
          ],
          answer: r`As elipses $x^2+2y^2=k$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Um circuito RL tem $E=12$ V, $R=4\ \Omega$, $L=2$ H e $i(0)=0$. Ache $i(t)$ e a corrente de regime.`,
        hint: r`$\frac ER=3$ e $\frac RL=2$.`,
        steps: [r`$i=3(1-e^{-2t})$.`],
        answer: r`$i(t)=3(1-e^{-2t})$; regime $3$ A`,
      },
      {
        statement: r`$1000$ reais rendem $10\%$ ao ano, com juros contínuos. Quanto há após $10$ anos?`,
        hint: r`$B'=0{,}1B$.`,
        steps: [r`$1000e^{0{,}1\cdot10}=1000e$.`],
        answer: r`$\approx$ $2718$ reais`,
      },
      {
        statement: r`Ache as trajetórias ortogonais das retas $y=cx$.`,
        hint: r`$y'=\frac yx$.`,
        steps: [r`Ortogonais: $y'=-\frac xy$, ou $y\,dy=-x\,dx$.`],
        answer: r`As circunferências $x^2+y^2=k$`,
      },
    ],
    [
      {
        statement: r`Um circuito RC tem $R=10\ \Omega$, $C=0{,}01$ F, $E=5$ V e $q(0)=0$. Ache $q(t)$.`,
        hint: r`$RC=0{,}1$ e $CE=0{,}05$.`,
        steps: [r`$q=0{,}05\left(1-e^{-10t}\right)$.`],
        answer: r`$q(t)=0{,}05(1-e^{-10t})$ C`,
      },
      {
        statement: r`Ache as trajetórias ortogonais das hipérboles $x^2-y^2=c$.`,
        hint: r`$2x-2yy'=0$ dá $y'=\frac xy$.`,
        steps: [r`Ortogonais: $y'=-\frac yx$: $\frac{dy}y=-\frac{dx}x$.`],
        answer: r`As hipérboles $xy=k$`,
      },
      {
        statement: r`Um tanque esvazia segundo $h'=-\sqrt h$, com $h(0)=16$. Quando ele esvazia?`,
        hint: r`Separe: $h^{-1/2}dh=-dt$.`,
        steps: [r`$2\sqrt h=-t+8$. $h=0$ em $t=8$.`],
        answer: r`$t=8$`,
      },
    ],
    [
      {
        statement: r`Um empréstimo de $10\,000$ reais cresce a $1\%$ ao mês (juros contínuos) e é pago continuamente à taxa $p$ por mês. Que $p$ quita em $24$ meses?`,
        hint: r`$B(24)=0$ em $B=\frac pr+\left(B_0-\frac pr\right)e^{rt}$.`,
        steps: [
          r`$\frac pr\left(1-e^{24r}\right)=-B_0e^{24r}$, então $p=\dfrac{rB_0e^{24r}}{e^{24r}-1}$.`,
          r`$p=\dfrac{100\,e^{0{,}24}}{e^{0{,}24}-1}=\dfrac{127{,}12}{0{,}2712}$.`,
        ],
        answer: r`$\approx$ $469$ reais por mês`,
      },
      {
        statement: r`Um remédio entra no sangue a $2$ mg/h e é eliminado à taxa $0{,}5c$. Com $c(0)=0$, ache $c(t)$ e quando chega a $90\%$ do nível de equilíbrio.`,
        hint: r`$c'=2-0{,}5c$; equilíbrio $4$.`,
        steps: [
          r`$c=4(1-e^{-0{,}5t})$.`,
          r`$90\%$: $e^{-0{,}5t}=0{,}1$, $t=2\ln10$.`,
        ],
        answer: r`$c=4(1-e^{-0{,}5t})$; $t\approx4{,}6$ h`,
      },
      {
        statement: r`No circuito RL com $E=12$ V, $R=4\ \Omega$, $L=2$ H, a fonte é desligada quando $i=3$ A. Em quanto tempo a corrente cai a $1\%$?`,
        hint: r`Sem fonte: $2i'+4i=0$.`,
        steps: [r`$i=3e^{-2t}$. $e^{-2t}=0{,}01$: $t=\frac{\ln100}2$.`],
        answer: r`$\approx2{,}3$ s`,
      },
    ],
    [
      {
        statement: r`Mostre que as trajetórias ortogonais das circunferências $x^2+y^2=2cx$ são as circunferências $x^2+y^2=2ky$.`,
        hint: r`Ache a EDO da primeira família e confira que a segunda satisfaz a recíproca negativa.`,
        steps: [
          r`Derivando e eliminando $c$: $y'=\dfrac{y^2-x^2}{2xy}$.`,
          r`Ortogonais: $y'=\dfrac{2xy}{x^2-y^2}$.`,
          r`Em $x^2+y^2=2ky$: $2x+2yy'=2ky'$, $y'=\dfrac{x}{k-y}$, e com $k=\frac{x^2+y^2}{2y}$, $y'=\dfrac{2xy}{x^2-y^2}$. Confere.`,
        ],
        answer: r`As circunferências $x^2+y^2=2ky$, tangentes ao eixo $x$ na origem`,
      },
      {
        statement: r`Um corpo é achado a $30^\circ$C numa sala a $20^\circ$C; $2$ horas depois está a $25^\circ$C. Supondo $37^\circ$C na hora da morte, quanto tempo antes da primeira medida ela ocorreu?`,
        hint: r`$T=20+10e^{-kt}$ com $t=0$ na primeira medida.`,
        steps: [
          r`$25=20+10e^{-2k}$: $k=\frac{\ln2}2$.`,
          r`$37=20+10e^{-kt}$: $e^{-kt}=1{,}7$, $t=-\dfrac{2\ln1{,}7}{\ln2}\approx-1{,}53$ h.`,
        ],
        answer: r`Cerca de $1$ h $32$ min antes`,
      },
      {
        statement: r`Um investidor deposita continuamente $200$ reais por mês numa aplicação que rende $0{,}5\%$ ao mês (contínuo), começando do zero. Quanto tem após $60$ meses?`,
        hint: r`$B'=0{,}005B+200$, $B(0)=0$.`,
        steps: [
          r`$B=\dfrac{200}{0{,}005}\left(e^{0{,}005t}-1\right)=40\,000\left(e^{0{,}005t}-1\right)$.`,
          r`$t=60$: $40\,000(e^{0{,}3}-1)\approx40\,000\cdot0{,}3499$.`,
        ],
        answer: r`$\approx$ $13\,996$ reais`,
      },
    ],
  ],
  moreTopics: ["Circuitos RL e RC", "Trajetórias ortogonais", "Aplicações de EDO"],
};
