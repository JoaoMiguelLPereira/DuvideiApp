import { exm, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f2IntroMHS: Lesson = {
  slug: "introducao-ao-mhs",
  title: "Introdução ao MHS",
  summary: "Movimento periódico, equação do MHS, amplitude, fase, período e relação com o movimento circular.",
  goals: [
    "Reconhecer o MHS pela força restauradora linear",
    "Escrever x(t), v(t) e a(t)",
    "Achar amplitude e fase a partir das condições iniciais",
  ],
  sections: [
    {
      id: "ideia",
      title: "O que é um MHS",
      blocks: [
        {
          type: "text",
          text: r`Uma massa numa mola, um pêndulo, uma corda de violão: tudo que vai e volta em torno de um equilíbrio. O caso mais simples, e o que aparece em quase tudo, é quando a força que puxa de volta é **proporcional ao deslocamento**: $F=-kx$. Afastou o dobro, volta com o dobro da força. Esse é o **movimento harmônico simples**.`,
        },
        {
          type: "formula",
          title: "Movimento harmônico simples",
          text: r`$$\frac{d^2x}{dt^2}=-\omega^2x,\qquad x=A\cos(\omega t+\phi),\qquad T=\frac{2\pi}{\omega},\ f=\frac1T$$`,
        },
        {
          type: "list",
          items: [
            r`**Como reconhecer:** se você chegar em "$\ddot x=-(\text{algo positivo})\cdot x$", é MHS, e esse "algo" é $\omega^2$.`,
            r`$A$ (**amplitude**): o afastamento máximo. $\omega$ (**frequência angular**, rad/s): diz quão rápido oscila. $\phi$ (**fase**): diz onde o movimento começa.`,
            r`$\omega$ e $f$ não são a mesma coisa: $\omega=2\pi f$. A frequência $f$ é em voltas por segundo (Hz).`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "o período depende de quão longe eu solto?" Não. No MHS, $T$ só depende de $\omega$ (da mola e da massa, ou do comprimento do pêndulo). Soltar de mais longe aumenta a amplitude e a velocidade, mas o tempo de uma volta é o mesmo.`,
        },
      ],
    },
    {
      id: "velocidade",
      title: "Velocidade, aceleração e o círculo",
      blocks: [
        {
          type: "formula",
          title: "Velocidade e aceleração",
          text: r`$$v=-A\omega\sin(\omega t+\phi),\quad a=-\omega^2x,\quad v_{max}=A\omega,\quad a_{max}=A\omega^2$$`,
        },
        {
          type: "text",
          text: r`O MHS é a **sombra de um movimento circular uniforme** num diâmetro: um ponto girando num círculo de raio $A$ com velocidade angular $\omega$, visto de lado. Por isso aparecem senos e cossenos, e por isso $\omega$ se chama "frequência angular".`,
        },
        {
          type: "list",
          items: [
            r`**No centro** ($x=0$): velocidade **máxima**, aceleração **zero** (não há força).`,
            r`**Nos extremos** ($x=\pm A$): velocidade **zero** (está virando), aceleração **máxima** (força máxima).`,
            r`**Em qualquer ponto:** $v=\pm\omega\sqrt{A^2-x^2}$, sem precisar do tempo.`,
          ],
        },
        {
          type: "example",
          statement: r`$x=0{,}1\cos(4t)$ (SI). Amplitude, período, $v_{max}$ e $a_{max}$.`,
          steps: [r`$A=0{,}1$ m; $T=\frac{2\pi}{4}=1{,}57$ s.`, r`$v_{max}=0{,}4$ m/s; $a_{max}=1{,}6$ m/s².`],
          answer: r`$A=0{,}1$ m, $T\approx1{,}57$ s, $v_{max}=0{,}4$ m/s, $a_{max}=1{,}6$ m/s²`,
        },
      ],
    },
    {
      id: "condicoes",
      title: "Achando A e φ a partir do início",
      blocks: [
        {
          type: "formula",
          title: "Condições iniciais",
          text: r`$$A=\sqrt{x_0^2+\left(\frac{v_0}{\omega}\right)^2},\qquad \tan\phi=-\frac{v_0}{\omega x_0}$$`,
        },
        {
          type: "list",
          items: [
            r`Solto do repouso em $x_0>0$: $A=x_0$ e $\phi=0$.`,
            r`Passando pelo centro para a direita em $t=0$: $\phi=-\frac\pi2$.`,
            r`Passando pelo centro para a esquerda: $\phi=+\frac\pi2$.`,
          ],
        },
        {
          type: "warning",
          text: r`A tangente não distingue $\phi$ de $\phi+\pi$. Sempre confira com o sinal de $x_0=A\cos\phi$ e de $v_0=-A\omega\sin\phi$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Período de $0{,}5$ s. Frequência angular?`, r`$2\pi/T$.`, [r`$\omega=\frac{2\pi}{T}=\frac{2\pi}{0{,}5}=4\pi\approx12{,}6$ rad/s.`], r`$\approx12{,}6$ rad/s`, {
        takeaway: r`$\omega=2\pi/T=2\pi f$.`,
      }),
      exm(r`$x=3\cos(2t)$ cm. Amplitude?`, r`Coeficiente.`, [r`Compare com $x=A\cos(\omega t+\phi)$: o número na frente do cosseno é a amplitude.`, r`$A=3$ cm (e $\omega=2$ rad/s, $\phi=0$).`], r`$3$ cm`, {
        takeaway: r`Leia $A$, $\omega$ e $\phi$ direto da equação.`,
      }),
      exm(r`Onde a velocidade é máxima no MHS?`, r`Energia cinética máxima.`, [r`No centro não há força, mas o corpo chega lá depois de ser acelerado o caminho todo desde o extremo.`, r`Logo é ali que a velocidade é máxima.`], r`No equilíbrio ($x=0$)`, {
        takeaway: r`Centro: $v$ máxima, $a$ zero.`,
      }),
      exm(r`Onde a aceleração é máxima?`, r`$a=-\omega^2x$.`, [r`A aceleração é proporcional ao deslocamento: maior $|x|$, maior $|a|$.`, r`Máxima em $x=\pm A$, onde a mola está mais deformada.`], r`Nos extremos ($x=\pm A$)`, {
        pitfalls: [r`Achar que aceleração máxima acontece junto com velocidade máxima.`],
        takeaway: r`Extremos: $v$ zero, $a$ máxima.`,
      }),
      exm(r`$A=0{,}2$ m e $\omega=5$ rad/s. Velocidade máxima?`, r`$A\omega$.`, [r`$v_{max}=A\omega=0{,}2\cdot5=1$ m/s.`], r`$1$ m/s`, {
        takeaway: r`$v_{max}=A\omega$; $a_{max}=A\omega^2$.`,
      }),
    ],
    [
      exm(r`$x=0{,}05\cos(10t+\pi/3)$. Posição em $t=0$.`, r`$\cos\frac\pi3=0{,}5$.`, [r`Em $t=0$, só sobra a fase: $x(0)=0{,}05\cos\frac\pi3$.`, r`$0{,}05\cdot0{,}5=0{,}025$ m.`], r`$2{,}5$ cm`, {
        takeaway: r`A fase dá a posição inicial: $x_0=A\cos\phi$.`,
      }),
      exm(r`$f=2$ Hz e $A=4$ cm. Aceleração máxima?`, r`$\omega=4\pi$.`, [r`$\omega=2\pi f=4\pi$ rad/s.`, r`$a_{max}=A\omega^2=0{,}04\cdot16\pi^2\approx6{,}3$ m/s².`], r`$\approx6{,}3$ m/s²`, {
        pitfalls: [r`Usar $f$ no lugar de $\omega$, ou esquecer de passar cm para m.`],
        takeaway: r`Converta $f$ para $\omega$ antes de usar as fórmulas.`,
      }),
      exm(r`Velocidade em $x=A/2$ em função de $v_{max}$.`, r`$v=\omega\sqrt{A^2-x^2}$.`, [r`$v=\omega\sqrt{A^2-\frac{A^2}4}=\omega\sqrt{\frac34A^2}=\frac{\sqrt3}{2}A\omega$.`, r`Como $A\omega=v_{max}$: $v=\frac{\sqrt3}2v_{max}\approx0{,}87v_{max}$.`], r`$\frac{\sqrt3}2v_{max}$`, {
        pitfalls: [r`Achar que na metade do caminho a velocidade é metade da máxima.`],
        takeaway: r`$v=\omega\sqrt{A^2-x^2}$ dá a velocidade em qualquer posição.`,
      }),
      exm(r`Começa em $x=0$ com $v_0>0$. Fase $\phi$ em $x=A\cos(\omega t+\phi)$?`, r`$\cos\phi=0$ e $\sin\phi<0$.`, [r`$x(0)=A\cos\phi=0$: $\phi=\pm\frac\pi2$.`, r`$v(0)=-A\omega\sin\phi>0$ exige $\sin\phi<0$: $\phi=-\frac\pi2$.`], r`$\phi=-\pi/2$`, {
        takeaway: r`Use $x_0$ para restringir $\phi$ e o sinal de $v_0$ para decidir.`,
      }),
      exm(r`Tempo para ir de $x=A$ a $x=A/2$.`, r`$\cos\omega t=\frac12$.`, [r`Começando em $x=A$: $x=A\cos\omega t$.`, r`$\cos\omega t=\frac12\Rightarrow\omega t=\frac\pi3$.`, r`$t=\frac{\pi/3}{2\pi/T}=\frac T6$.`], r`$T/6$`, {
        pitfalls: [r`Responder $T/8$ (metade de $T/4$): o movimento não é uniforme, perto do extremo ele é lento.`],
        takeaway: r`Tempos no MHS: resolva o cosseno, não faça regra de três.`,
      }),
    ],
    [
      exm(r`$x_0=0{,}1$ m, $v_0=0{,}4$ m/s, $\omega=4$ rad/s. Amplitude?`, r`$\sqrt{x_0^2+(v_0/\omega)^2}$.`, [r`$\frac{v_0}\omega=\frac{0{,}4}4=0{,}1$ m.`, r`$A=\sqrt{0{,}01+0{,}01}=\sqrt{0{,}02}\approx0{,}141$ m.`], r`$\approx0{,}141$ m`, {
        understand: r`Como ele já tem velocidade em $x_0$, vai passar de $x_0$ antes de voltar: $A>x_0$.`,
        takeaway: r`Com velocidade inicial, a amplitude é maior que $x_0$.`,
      }),
      exm(r`Fase no caso anterior.`, r`$\tan\phi=-\frac{v_0}{\omega x_0}=-1$, com $x_0>0$.`, [r`$\tan\phi=-\frac{0{,}4}{4\cdot0{,}1}=-1$: $\phi=-\frac\pi4$ ou $\frac{3\pi}4$.`, r`Como $x_0=A\cos\phi>0$, o cosseno é positivo: $\phi=-\frac\pi4$.`], r`$\phi=-\pi/4$`, {
        takeaway: r`Desempate a tangente pelo sinal de $\cos\phi$.`,
      }),
      exm(r`Pistão de motor com curso de $10$ cm a $3000$ rpm (aproximadamente MHS). Aceleração máxima?`, r`$A=0{,}05$, $\omega=314$.`, [r`Curso é de extremo a extremo: $A=\frac{10}{2}=5$ cm.`, r`$\omega=3000\cdot\frac{2\pi}{60}\approx314$ rad/s; $\omega^2\approx98\,600$.`, r`$a_{max}=0{,}05\cdot98\,600\approx4900$ m/s².`], r`$\approx4900$ m/s² ($\approx500g$)`, {
        pitfalls: [r`Usar o curso inteiro como amplitude.`],
        takeaway: r`Amplitude é metade da distância entre os extremos.`,
      }),
      exm(r`Moeda sobre uma plataforma em MHS vertical com $f=5$ Hz. Amplitude máxima sem a moeda se soltar ($g=10$)?`, r`$a_{max}=g$.`, [r`No ponto mais alto, a plataforma acelera para baixo com $A\omega^2$. A moeda só acompanha se essa aceleração não passar de $g$ (senão a plataforma "foge" dela).`, r`$A\omega^2=g\Rightarrow A=\frac{g}{\omega^2}=\frac{10}{(10\pi)^2}=\frac{10}{987}\approx0{,}01$ m.`], r`$\approx1$ cm`, {
        takeaway: r`Objeto solto sobre algo em MHS vertical: descola se $a_{max}>g$.`,
      }),
      exm(r`Mostre que $x=B\cos\omega t+C\sin\omega t$ é um MHS e ache a amplitude.`, r`Escreva como $A\cos(\omega t+\phi)$.`, [r`Expanda: $A\cos(\omega t+\phi)=A\cos\phi\cos\omega t-A\sin\phi\sin\omega t$.`, r`Compare: $A\cos\phi=B$ e $-A\sin\phi=C$.`, r`Some os quadrados: $A^2=B^2+C^2$.`], r`$A=\sqrt{B^2+C^2}$`, {
        takeaway: r`Seno + cosseno de mesma frequência = um único MHS.`,
      }),
    ],
    [
      exm(r`Túnel reto pelo centro da Terra (densidade uniforme). Mostre que um objeto faz MHS e ache o período ($R=6{,}4\times10^6$ m, $g=9{,}8$).`, r`Dentro da esfera, $g(r)=g\frac rR$.`, [r`Dentro da Terra só a massa interna atrai, e o campo cresce linearmente: aceleração $-\frac gRr$.`, r`$\ddot r=-\frac gRr$ é a equação do MHS com $\omega=\sqrt{g/R}$.`, r`$T=2\pi\sqrt{\frac{6{,}4\times10^6}{9{,}8}}\approx5{,}1\times10^3$ s.`], r`$T\approx84$ min`, {
        takeaway: r`Achou $\ddot x=-(\text{const})x$? É MHS, e a constante é $\omega^2$.`,
      }),
      exm(r`Duas partículas em MHS com mesmo $A$ e $\omega$, defasadas de $\pi/2$, cada uma num eixo. Trajetória do ponto $(x,y)$?`, r`$x=A\cos\omega t$, $y=A\sin\omega t$.`, [r`Defasagem de $\frac\pi2$ transforma cosseno em seno.`, r`$x^2+y^2=A^2(\cos^2+\sin^2)=A^2$.`], r`Círculo`, {
        takeaway: r`É a volta do MHS ao movimento circular que o gerou.`,
      }),
      exm(r`Soma de $x_1=A\cos\omega t$ e $x_2=A\cos(\omega t+\delta)$. Amplitude resultante?`, r`Fasores.`, [r`Represente cada MHS por uma seta de comprimento $A$ girando; o ângulo entre elas é $\delta$.`, r`A soma das setas tem comprimento $2A\cos\frac\delta2$ (losango).`], r`$2A|\cos(\delta/2)|$`, {
        takeaway: r`Em fase somam ($2A$); em oposição cancelam ($0$).`,
      }),
      exm(r`Tempo médio em que a partícula passa com $|x|>A/2$ numa oscilação.`, r`$|\cos\theta|>\frac12$ ocupa que fração do ciclo?`, [r`Com $\theta=\omega t+\phi$ percorrendo $2\pi$ uniformemente, conte os ângulos com $|\cos\theta|>\frac12$.`, r`São $\theta\in(-\frac\pi3,\frac\pi3)$ e $(\frac{2\pi}3,\frac{4\pi}3)$: total $\frac{4\pi}3$, ou $\frac23$ do ciclo.`], r`$2/3$ do período`, {
        takeaway: r`O corpo passa a maior parte do tempo perto dos extremos, onde é lento.`,
      }),
      exm(r`Mostre que $v^2=\omega^2(A^2-x^2)$ a partir de $x(t)$ e $v(t)$.`, r`$\sin^2+\cos^2$.`, [r`$\frac xA=\cos(\omega t+\phi)$ e $\frac{v}{A\omega}=-\sin(\omega t+\phi)$.`, r`Some os quadrados: $\frac{x^2}{A^2}+\frac{v^2}{A^2\omega^2}=1$.`, r`Isole $v^2$.`], r`$v^2=\omega^2(A^2-x^2)$`, {
        takeaway: r`Eliminando o tempo, você liga $v$ e $x$ direto.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f2MassaMola: Lesson = {
  slug: "oscilador-massa-mola",
  title: "Oscilador Massa-Mola",
  summary: "Período do sistema massa-mola horizontal e vertical, associação de molas e medidas de massa.",
  goals: [
    "Calcular o período de um sistema massa-mola",
    "Tratar a mola vertical deslocando o equilíbrio",
    "Associar molas em série e em paralelo",
  ],
  sections: [
    {
      id: "massa-mola",
      title: "Massa-mola",
      blocks: [
        {
          type: "text",
          text: r`É o MHS "de livro": a mola faz $F=-kx$, a 2ª lei dá $m\ddot x=-kx$, e comparando com $\ddot x=-\omega^2x$ sai $\omega^2=\frac km$. **Mola dura** (k grande) oscila rápido; **massa grande** oscila devagar.`,
        },
        {
          type: "formula",
          title: "Período",
          text: r`$$m\ddot x=-kx,\qquad \omega=\sqrt{\frac km},\qquad T=2\pi\sqrt{\frac mk}$$ O período não depende da amplitude.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** é $\sqrt{m/k}$ ou $\sqrt{k/m}$? Pense: massa maior deve deixar **mais lento**, então $T$ cresce com $m$: $T=2\pi\sqrt{m/k}$. E $\omega$ é o inverso: $\sqrt{k/m}$.`,
        },
        {
          type: "example",
          statement: r`Massa de $0{,}5$ kg numa mola de $200$ N/m. Período e frequência?`,
          steps: [r`$\omega=\sqrt{400}=20$ rad/s.`, r`$T=\frac{2\pi}{20}=0{,}314$ s; $f=3{,}18$ Hz.`],
          answer: r`$T\approx0{,}31$ s e $f\approx3{,}2$ Hz`,
        },
      ],
    },
    {
      id: "vertical",
      title: "Mola vertical",
      blocks: [
        {
          type: "text",
          text: r`Pendurando a massa, o peso estica a mola até um **novo equilíbrio**, $\Delta=\frac{mg}{k}$ abaixo do comprimento natural. A gravidade só faz isso: **muda o centro** da oscilação. Medindo $x$ a partir desse novo equilíbrio, o movimento é o mesmo MHS com $\omega=\sqrt{k/m}$.`,
        },
        {
          type: "formula",
          title: "Atalho",
          text: r`$$\frac km=\frac g\Delta\quad\Rightarrow\quad T=2\pi\sqrt{\frac\Delta g}$$ Basta saber quanto a mola esticou com a massa parada.`,
        },
        {
          type: "warning",
          text: r`A amplitude é medida a partir do **equilíbrio com o peso**, não do comprimento natural da mola. Se você puxa $3$ cm abaixo do equilíbrio e solta, $A=3$ cm.`,
        },
      ],
    },
    {
      id: "associacao",
      title: "Associação de molas",
      blocks: [
        {
          type: "formula",
          title: "Constante equivalente",
          text: r`$$\text{Paralelo: }k_{eq}=k_1+k_2,\qquad \text{Série: }\frac1{k_{eq}}=\frac1{k_1}+\frac1{k_2}$$`,
        },
        {
          type: "list",
          items: [
            r`**Paralelo** (lado a lado, mesma deformação): as forças somam, mola mais dura.`,
            r`**Série** (uma depois da outra, mesma força): as deformações somam, mola mais mole.`,
            r`**Massa entre duas molas presas em paredes opostas:** desloque $x$; uma estica e a outra comprime, e **as duas** puxam de volta. Isso é paralelo: $k_1+k_2$.`,
            r`**Cortar uma mola ao meio** dobra o $k$: cada metade deforma metade com a mesma força.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$m=1$ kg e $k=100$ N/m. $\omega$?`, r`$\sqrt{k/m}$.`, [r`$\omega=\sqrt{\frac{100}{1}}=10$ rad/s.`], r`$10$ rad/s`, {
        takeaway: r`$\omega=\sqrt{k/m}$.`,
      }),
      exm(r`Se a massa quadruplica, o período...`, r`$T\propto\sqrt m$.`, [r`$T=2\pi\sqrt{m/k}$: $m\to4m$ multiplica $T$ por $\sqrt4=2$.`], r`Dobra`, {
        takeaway: r`Raiz quadrada: fator $4$ vira fator $2$.`,
      }),
      exm(r`Se $k$ quadruplica, a frequência...`, r`$f\propto\sqrt k$.`, [r`$f=\frac1{2\pi}\sqrt{k/m}$: $k\to4k$ multiplica $f$ por $2$.`], r`Dobra`, {
        takeaway: r`Mola mais dura, oscilação mais rápida.`,
      }),
      exm(r`Mola esticada $10$ cm por uma massa pendurada ($g=10$). Período?`, r`$2\pi\sqrt{\Delta/g}$.`, [r`No equilíbrio, $k\Delta=mg$, então $\frac mk=\frac\Delta g$.`, r`$T=2\pi\sqrt{\frac{0{,}1}{10}}=2\pi\cdot0{,}1\approx0{,}63$ s.`], r`$\approx0{,}63$ s`, {
        takeaway: r`Mola vertical: $T=2\pi\sqrt{\Delta/g}$, sem precisar de $m$ nem $k$.`,
      }),
      exm(r`O período depende da amplitude?`, r`MHS ideal.`, [r`$T=2\pi\sqrt{m/k}$ não tem $A$. Amplitude maior significa percorrer mais distância, mas mais rápido, e as duas coisas compensam.`], r`Não`, {
        takeaway: r`No MHS ideal, o período não depende da amplitude.`,
      }),
    ],
    [
      exm(r`Que massa numa mola de $50$ N/m dá $T=1$ s?`, r`$m=\frac{kT^2}{4\pi^2}$.`, [r`Isole $m$ em $T^2=4\pi^2\frac mk$: $m=\frac{kT^2}{4\pi^2}$.`, r`$m=\frac{50\cdot1}{39{,}5}\approx1{,}27$ kg.`], r`$\approx1{,}27$ kg`, {
        takeaway: r`Eleve ao quadrado para tirar a raiz antes de isolar.`,
      }),
      exm(r`Massa $m$ com duas molas iguais $k$ em paralelo. Período?`, r`$k_{eq}=2k$.`, [r`Paralelo: $k_{eq}=2k$.`, r`$T=2\pi\sqrt{\frac m{2k}}=\frac{1}{\sqrt2}\cdot2\pi\sqrt{\frac mk}=\frac{T_0}{\sqrt2}$.`], r`$T_0/\sqrt2$`, {
        takeaway: r`Paralelo endurece: período menor.`,
      }),
      exm(r`Mesmas molas em série.`, r`$k_{eq}=k/2$.`, [r`Série: $\frac1{k_{eq}}=\frac2k\Rightarrow k_{eq}=\frac k2$.`, r`$T=2\pi\sqrt{\frac{2m}{k}}=\sqrt2\,T_0$.`], r`$\sqrt2\,T_0$`, {
        pitfalls: [r`Somar as constantes em série, como se fossem resistores em série.`],
        takeaway: r`Série amolece: período maior.`,
      }),
      exm(r`Mola cortada ao meio: nova constante?`, r`Metade do comprimento, metade da deformação.`, [r`A mola inteira são duas metades em série. Sob a mesma força, cada metade deforma metade do total.`, r`Mesma força, metade da deformação: $k'=\frac{F}{x/2}=2k$.`], r`$2k$`, {
        takeaway: r`Mola mais curta é mais dura.`,
      }),
      exm(r`Astronauta numa "balança" de mola em órbita oscila com $T=2$ s numa cadeira de $k=600$ N/m (cadeira de $10$ kg). Massa dele?`, r`$m_{total}=\frac{kT^2}{4\pi^2}$.`, [r`Em órbita, balança de peso não funciona, mas o período de oscilação depende da **massa**, não do peso.`, r`$m_{total}=\frac{600\cdot4}{39{,}5}\approx60{,}8$ kg.`, r`Tire a cadeira: $60{,}8-10=50{,}8$ kg.`], r`$\approx50{,}8$ kg`, {
        pitfalls: [r`Esquecer de descontar a massa da cadeira.`],
        takeaway: r`O período de uma mola "pesa" massas mesmo sem gravidade.`,
      }),
    ],
    [
      exm(r`Massa de $2$ kg em $k=800$ N/m solta de $x=0{,}05$ m. Velocidade em $x=0{,}03$ m?`, r`$\omega\sqrt{A^2-x^2}$.`, [r`Solta do repouso: $A=0{,}05$ m. $\omega=\sqrt{800/2}=20$ rad/s.`, r`$v=20\sqrt{0{,}0025-0{,}0009}=20\sqrt{0{,}0016}=20\cdot0{,}04=0{,}8$ m/s.`], r`$0{,}8$ m/s`, {
        takeaway: r`"Solto de" = amplitude.`,
      }),
      exm(r`Massa pendurada estica a mola $2$ cm. Puxada mais $3$ cm e solta. Amplitude e período ($g=10$)?`, r`Amplitude a partir do equilíbrio.`, [r`O equilíbrio com o peso é $2$ cm abaixo do natural. Puxou $3$ cm abaixo **desse** equilíbrio e soltou: $A=3$ cm.`, r`$T=2\pi\sqrt{\frac{\Delta}{g}}=2\pi\sqrt{\frac{0{,}02}{10}}=2\pi\sqrt{0{,}002}\approx0{,}28$ s.`], r`$A=3$ cm e $T\approx0{,}28$ s`, {
        pitfalls: [r`Responder $A=5$ cm, medindo do comprimento natural.`],
        takeaway: r`Na mola vertical, tudo se mede do equilíbrio com o peso.`,
      }),
      exm(r`Corpo de $4$ kg numa mola oscila com $T=0{,}5$ s. Que massa somar para $T=1$ s?`, r`$T\propto\sqrt m$.`, [r`Para dobrar $T$, a massa total precisa quadruplicar: $4\cdot4=16$ kg.`, r`Já tem $4$ kg: falta somar $12$ kg.`], r`$12$ kg`, {
        pitfalls: [r`Responder $16$ kg (a massa total, não a que falta).`],
        takeaway: r`Leia se a pergunta é o total ou o acréscimo.`,
      }),
      exm(r`Massa entre duas molas $k_1$ e $k_2$ presas em paredes opostas. Período?`, r`Deslocado $x$, as duas puxam de volta.`, [r`Deslocando $x$ para a direita: a mola da esquerda estica e puxa para a esquerda ($k_1x$); a da direita comprime e empurra para a esquerda ($k_2x$).`, r`$F=-(k_1+k_2)x$: é paralelo.`], r`$2\pi\sqrt{m/(k_1+k_2)}$`, {
        takeaway: r`Desenhe o deslocamento e veja para onde cada mola puxa.`,
      }),
      exm(r`Bloco de $1$ kg a $2$ m/s bate e gruda em outro de $1$ kg preso a uma mola de $100$ N/m em repouso. Amplitude?`, r`Choque inelástico, depois MHS.`, [r`**Choque** (momento): $1\cdot2=2V\Rightarrow V=1$ m/s.`, r`**Depois:** massa $2$ kg na mola, $\omega=\sqrt{100/2}=\sqrt{50}\approx7{,}07$ rad/s.`, r`O choque acontece no equilíbrio, então $V$ é a velocidade máxima: $A=\frac{V}{\omega}=\frac1{7{,}07}\approx0{,}14$ m.`], r`$\approx0{,}14$ m`, {
        pitfalls: [r`Usar conservação de energia no choque inelástico.`],
        takeaway: r`Choque: momento. Depois do choque: MHS com a nova massa.`,
      }),
    ],
    [
      exm(r`Mola com massa $m_s$: mostre que o período fica $2\pi\sqrt{\frac{m+m_s/3}{k}}$.`, r`Energia cinética da mola com velocidade linear ao longo dela.`, [r`Um pedaço da mola a uma distância $y$ da parede anda com velocidade $\frac yLv$ (a ponta presa fica parada, a ponta com a massa anda $v$).`, r`$K_{mola}=\int_0^L\frac12\frac{m_s}{L}\left(\frac{y}{L}v\right)^2dy=\frac12\cdot\frac{m_s}{3}v^2$.`, r`A energia cinética total é $\frac12\left(m+\frac{m_s}3\right)v^2$: a mola conta como um terço da massa dela.`], r`Massa efetiva $m+m_s/3$`, {
        takeaway: r`Massa efetiva = o que aparece no $\frac12(\dots)v^2$.`,
      }),
      exm(r`Cilindro maciço (massa $M$, raio $R$) preso pelo eixo a uma mola, rolando sem deslizar. Período?`, r`$K=\frac34M\dot x^2$.`, [r`Energia cinética: translação $\frac12M\dot x^2$ + rotação $\frac12\cdot\frac12MR^2\left(\frac{\dot x}R\right)^2=\frac14M\dot x^2$. Total: $\frac34M\dot x^2=\frac12\left(\frac32M\right)\dot x^2$.`, r`Massa efetiva $\frac32M$ com a mola $k$: $T=2\pi\sqrt{\frac{3M}{2k}}$.`], r`$2\pi\sqrt{\frac{3M}{2k}}$`, {
        takeaway: r`Rolamento aumenta a inércia efetiva: oscila mais devagar.`,
      }),
      exm(r`Dois blocos $m_1$ e $m_2$ ligados por mola numa mesa lisa. Frequência de oscilação?`, r`Massa reduzida.`, [r`O centro de massa fica parado (ou anda reto); o que oscila é a distância entre eles.`, r`Esse movimento relativo se comporta como uma massa $\mu=\frac{m_1m_2}{m_1+m_2}$ numa mola $k$.`], r`$\omega=\sqrt{k/\mu}$`, {
        takeaway: r`Dois corpos livres numa mola: troque $m$ pela massa reduzida.`,
      }),
      exm(r`Massa ligada a duas molas iguais perpendiculares ao movimento, esticadas com tração $T$ e comprimento $L$. Para pequenas oscilações transversais, $\omega$?`, r`Componente transversal $2T\frac{y}{L}$.`, [r`Deslocando $y$, cada mola inclina de um ângulo $\approx\frac yL$ e puxa de volta com $T\frac yL$.`, r`Duas molas: $m\ddot y=-\frac{2T}{L}y$, ou seja $\omega^2=\frac{2T}{mL}$.`], r`$\omega=\sqrt{2T/(mL)}$`, {
        takeaway: r`Pequenas oscilações: aproxime até ficar $\ddot y=-(\dots)y$.`,
      }),
      exm(r`Bloco numa mola sobre uma mesa com atrito cinético $\mu$. Mostre que a amplitude cai $\frac{2\mu mg}{k}$ a cada meio ciclo.`, r`Energia perdida em meio ciclo.`, [r`De um extremo $A_1$ ao outro $A_2$ (meio ciclo), o bloco anda $A_1+A_2$ e o atrito tira $\mu mg(A_1+A_2)$.`, r`Energia: $\frac12k(A_1^2-A_2^2)=\mu mg(A_1+A_2)$.`, r`Fatorando $A_1^2-A_2^2=(A_1-A_2)(A_1+A_2)$: $\frac12k(A_1-A_2)=\mu mg$.`], r`$A_1-A_2=2\mu mg/k$ (decai linearmente)`, {
        takeaway: r`Atrito seco: amplitude cai em linha reta; atrito viscoso: cai exponencialmente.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f2EnergiaMHS: Lesson = {
  slug: "energia-no-mhs",
  title: "Energia no MHS",
  summary: "Energia cinética e potencial no MHS, conservação da energia e médias no tempo.",
  goals: [
    "Calcular energias em cada ponto do MHS",
    "Usar a energia para achar velocidades e amplitudes",
    "Calcular médias de energia num período",
  ],
  sections: [
    {
      id: "energia",
      title: "Conservação da energia",
      blocks: [
        {
          type: "text",
          text: r`Sem atrito, a energia só troca de forma: nos **extremos** está toda na mola (potencial), no **centro** está toda no movimento (cinética). Isso é o jeito mais rápido de resolver muita questão de MHS, sem precisar do tempo.`,
        },
        {
          type: "formula",
          title: "Energias no MHS",
          text: r`$$E=\tfrac12kA^2=\tfrac12mv^2+\tfrac12kx^2,\qquad v=\pm\omega\sqrt{A^2-x^2}$$ Em média, metade da energia é cinética e metade potencial: $\bar K=\bar U=\frac E2$.`,
        },
        {
          type: "list",
          items: [
            r`**Energia total pela amplitude:** $E=\frac12kA^2$ (no extremo, $v=0$).`,
            r`**Energia total pela velocidade máxima:** $E=\frac12mv_{max}^2$ (no centro, $x=0$).`,
            r`**Em qualquer ponto:** $K=E-U=\frac12k(A^2-x^2)$.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** em $x=\frac A2$ a energia está metade-metade? Não: $U=\frac12k\frac{A^2}4=\frac E4$. A energia vai com o **quadrado** de $x$. A divisão meio a meio acontece em $x=\frac{A}{\sqrt2}$.`,
        },
        {
          type: "text",
          text: r`Energia e amplitude: $E\propto A^2$. Dobrar a amplitude quadruplica a energia, mas o período não muda.`,
        },
        {
          type: "example",
          statement: r`Massa-mola com $k=400$ N/m e $A=0{,}05$ m. Energia total e posição onde $K=U$?`,
          steps: [r`$E=\frac12\cdot400\cdot0{,}0025=0{,}5$ J.`, r`$U=\frac E2$: $\frac12kx^2=\frac14kA^2$.`],
          answer: r`$E=0{,}5$ J e $x=\pm\frac{A}{\sqrt2}\approx\pm3{,}5$ cm`,
        },
      ],
    },
    {
      id: "minimo",
      title: "Por que o MHS aparece em todo lugar",
      blocks: [
        {
          type: "text",
          text: r`Perto do fundo de **qualquer** poço de energia potencial, a curva parece uma parábola: $U\approx U_0+\frac12U''(x_0)(x-x_0)^2$. Parábola de energia é exatamente a de uma mola, com $k_{ef}=U''(x_0)$. Por isso pequenas oscilações em torno de um equilíbrio estável são quase sempre MHS.`,
        },
        {
          type: "formula",
          title: "Constante efetiva",
          text: r`$$k_{ef}=\left.\frac{d^2U}{dx^2}\right|_{x_0},\qquad \omega=\sqrt{\frac{k_{ef}}{m}}$$`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$k=200$ N/m e $A=0{,}1$ m. Energia total?`, r`$\frac12kA^2$.`, [r`$E=\frac12\cdot200\cdot0{,}01=1$ J.`], r`$1$ J`, {
        takeaway: r`$E=\frac12kA^2$.`,
      }),
      exm(r`Se a amplitude triplica, a energia...`, r`$A^2$.`, [r`$E\propto A^2$: fator $3$ na amplitude vira $3^2=9$ na energia.`], r`Fica $9$ vezes maior`, {
        takeaway: r`Energia vai com o quadrado da amplitude.`,
      }),
      exm(r`No extremo, quanto vale a energia cinética?`, r`$v=0$.`, [r`No extremo o corpo para para voltar: $v=0$, então $K=0$ e toda a energia é potencial.`], r`Zero`, {
        takeaway: r`Extremo: tudo potencial.`,
      }),
      exm(r`No equilíbrio, quanto vale a potencial elástica?`, r`$x=0$.`, [r`$U=\frac12kx^2$ com $x=0$ dá zero: toda a energia é cinética.`], r`Zero`, {
        takeaway: r`Centro: tudo cinético.`,
      }),
      exm(r`$E=2$ J; massa de $1$ kg. Velocidade máxima?`, r`$\frac12mv^2=E$.`, [r`No centro, toda a energia é cinética: $\frac12\cdot1\cdot v^2=2\Rightarrow v^2=4$.`, r`$v_{max}=2$ m/s.`], r`$2$ m/s`, {
        takeaway: r`$v_{max}=\sqrt{2E/m}$.`,
      }),
    ],
    [
      exm(r`$k=100$ N/m, $A=0{,}2$ m. Energia cinética em $x=0{,}1$ m?`, r`$E-U$.`, [r`Total: $E=\frac12\cdot100\cdot0{,}04=2$ J.`, r`Potencial em $x=0{,}1$: $U=\frac12\cdot100\cdot0{,}01=0{,}5$ J.`, r`$K=2-0{,}5=1{,}5$ J.`], r`$1{,}5$ J`, {
        takeaway: r`Cinética em qualquer ponto: total menos potencial.`,
      }),
      exm(r`Em que fração da amplitude $K=3U$?`, r`$U=E/4$.`, [r`$K+U=E$ e $K=3U$: $4U=E\Rightarrow U=\frac E4$.`, r`$\frac12kx^2=\frac14\cdot\frac12kA^2\Rightarrow x^2=\frac{A^2}4$.`], r`$x=\pm A/2$`, {
        takeaway: r`Traduza a condição de energia em $U$ e use $U=\frac12kx^2$.`,
      }),
      exm(r`Massa de $0{,}5$ kg com $v_{max}=2$ m/s e $\omega=10$ rad/s. Amplitude e energia?`, r`$A=v_{max}/\omega$.`, [r`$A=\frac{v_{max}}{\omega}=\frac2{10}=0{,}2$ m.`, r`$E=\frac12mv_{max}^2=\frac12\cdot0{,}5\cdot4=1$ J.`], r`$A=0{,}2$ m e $E=1$ J`, {
        takeaway: r`$v_{max}=A\omega$ liga velocidade e amplitude.`,
      }),
      exm(r`Energia média cinética num período, se $E=4$ J.`, r`Metade.`, [r`Ao longo de um ciclo, a energia passa tanto tempo como cinética quanto como potencial: $\bar K=\bar U=\frac E2$.`, r`$\bar K=2$ J.`], r`$2$ J`, {
        takeaway: r`Em média: metade cinética, metade potencial.`,
      }),
      exm(r`Massa-mola com $E=0{,}36$ J e $k=200$ N/m. Amplitude?`, r`$A=\sqrt{2E/k}$.`, [r`$\frac12kA^2=E\Rightarrow A=\sqrt{\frac{2\cdot0{,}36}{200}}=\sqrt{0{,}0036}=0{,}06$ m.`], r`$0{,}06$ m`, {
        takeaway: r`$A=\sqrt{2E/k}$.`,
      }),
    ],
    [
      exm(r`Bloco de $2$ kg a $3$ m/s comprime uma mola de $k=450$ N/m (sem atrito) e volta. Compressão máxima e tempo de contato?`, r`Meio período.`, [r`Energia: $\frac12mv^2=\frac12kA^2\Rightarrow A=v\sqrt{m/k}=3\cdot\sqrt{\frac{2}{450}}=3\cdot\frac{1}{15}=0{,}2$ m.`, r`Enquanto encostado na mola, o bloco faz meio ciclo de MHS (entra, para, sai): $\frac T2=\pi\sqrt{m/k}=\frac{\pi}{15}\approx0{,}21$ s.`], r`$0{,}2$ m e $\approx0{,}21$ s`, {
        takeaway: r`Bloco que bate e volta numa mola: contato dura meio período.`,
      }),
      exm(r`Pêndulo de $1$ m com amplitude angular de $10°$ e massa de $0{,}2$ kg. Energia ($g=10$)?`, r`$mgL(1-\cos\theta)$.`, [r`No extremo, a altura acima do ponto mais baixo é $h=L(1-\cos10°)=1\cdot0{,}0152$ m.`, r`$E=mgh=0{,}2\cdot10\cdot0{,}0152\approx0{,}030$ J.`], r`$\approx0{,}030$ J`, {
        takeaway: r`Pêndulo: altura do extremo é $L(1-\cos\theta_0)$.`,
      }),
      exm(r`Mola vertical: mostre que a energia total (elástica + gravitacional + cinética) se escreve $\frac12ky^2+\frac12mv^2$ + constante, com $y$ medido do equilíbrio.`, r`Expanda $\frac12k(y+\Delta)^2-mgy$.`, [r`Com $y$ para baixo a partir do equilíbrio, a mola está esticada $y+\Delta$ e a gravitacional é $-mgy$.`, r`$\frac12k(y+\Delta)^2-mgy=\frac12ky^2+(k\Delta-mg)y+\frac12k\Delta^2$.`, r`Como $k\Delta=mg$, o termo linear some.`], r`Mesma forma do caso horizontal`, {
        takeaway: r`A gravidade só desloca o zero; a mola vertical é igual à horizontal.`,
      }),
      exm(r`Oscilador com $E=1$ J perde $2\%$ da energia por ciclo. Quanto cai a amplitude por ciclo?`, r`$E\propto A^2$.`, [r`$\frac{A'}{A}=\sqrt{\frac{E'}{E}}=\sqrt{0{,}98}\approx0{,}99$.`, r`A amplitude cai cerca de $1\%$: metade da porcentagem da energia.`], r`$\approx1\%$`, {
        takeaway: r`Perdas pequenas: % na amplitude ≈ metade da % na energia.`,
      }),
      exm(r`Massa-mola com $\omega=5$ rad/s; em $t=0$, $x=0{,}03$ m e $v=0{,}2$ m/s. Amplitude pela energia.`, r`$A^2=x^2+v^2/\omega^2$.`, [r`$\frac12kA^2=\frac12kx^2+\frac12mv^2$; divida por $\frac k2$ e use $\frac mk=\frac1{\omega^2}$.`, r`$A^2=0{,}0009+\frac{0{,}04}{25}=0{,}0009+0{,}0016=0{,}0025$.`], r`$0{,}05$ m`, {
        takeaway: r`Amplitude pela energia: $A^2=x^2+(v/\omega)^2$.`,
      }),
    ],
    [
      exm(r`Mostre que $\bar K=\frac E2$ calculando a média de $\sin^2$ num período.`, r`$\overline{\sin^2}=\frac12$.`, [r`$K=\frac12mA^2\omega^2\sin^2(\omega t+\phi)=E\sin^2(\omega t+\phi)$, já que $m\omega^2=k$.`, r`A média de $\sin^2$ num período é $\frac12$ (porque $\sin^2+\cos^2=1$ e as duas têm a mesma média).`], r`$\bar K=E/2$`, {
        takeaway: r`Média de $\sin^2$ ou $\cos^2$ num ciclo: $\frac12$.`,
      }),
      exm(r`Partícula numa energia potencial $U=U_0\left(1-\cos\frac{x}{a}\right)$. Período para pequenas oscilações?`, r`$U\approx\frac{U_0}{2a^2}x^2$.`, [r`Para $x$ pequeno, $1-\cos u\approx\frac{u^2}2$: $U\approx\frac{U_0}{2a^2}x^2$.`, r`Compare com $\frac12k_{ef}x^2$: $k_{ef}=\frac{U_0}{a^2}$.`, r`$T=2\pi\sqrt{\frac{m}{k_{ef}}}=2\pi a\sqrt{\frac m{U_0}}$.`], r`$T=2\pi a\sqrt{m/U_0}$`, {
        takeaway: r`Pequenas oscilações: aproxime $U$ por uma parábola e leia $k_{ef}$.`,
      }),
      exm(r`Molécula diatômica: $U=D(1-e^{-a(r-r_0)})^2$ (Morse). Frequência de vibração pequena?`, r`$U''(r_0)$.`, [r`Perto de $r_0$: $e^{-u}\approx1-u$, então $U\approx D\,a^2(r-r_0)^2$.`, r`$k_{ef}=2Da^2$. Os dois átomos vibram um contra o outro: use a massa reduzida $\mu$.`], r`$\omega=a\sqrt{2D/\mu}$`, {
        takeaway: r`$k_{ef}=U''$ no mínimo; massa reduzida para dois corpos.`,
      }),
      exm(r`Por que, na energia potencial perto de qualquer mínimo, as pequenas oscilações são harmônicas?`, r`Série de Taylor.`, [r`Taylor em torno do mínimo: $U\approx U_0+U'(x_0)(x-x_0)+\frac12U''(x_0)(x-x_0)^2$.`, r`No mínimo $U'(x_0)=0$; sobra uma parábola, que é a energia de uma mola.`], r`Porque $U$ é aproximadamente quadrática perto do mínimo`, {
        takeaway: r`Todo fundo de poço é uma mola, se você olhar de perto.`,
      }),
      exm(r`Massa-mola em que a mola tem $U=\frac12kx^2+\frac14\beta x^4$. O período cresce ou diminui com a amplitude se $\beta>0$?`, r`Mola mais dura em grandes amplitudes.`, [r`A força é $-kx-\beta x^3$: com $\beta>0$, em amplitudes grandes a mola puxa mais forte que a linear.`, r`Força restauradora maior ⟹ volta mais rápido ⟹ período menor.`], r`Diminui`, {
        takeaway: r`Fora do MHS ideal, o período passa a depender da amplitude.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f2Pendulos: Lesson = {
  slug: "pendulos",
  title: "Pêndulos",
  summary: "Pêndulo simples, pêndulo físico, pêndulo de torção e aplicações na medida de g.",
  goals: [
    "Calcular o período do pêndulo simples para pequenas oscilações",
    "Tratar pêndulos físicos com o momento de inércia",
    "Usar pêndulos para medir g e momentos de inércia",
  ],
  sections: [
    {
      id: "simples",
      title: "Pêndulo simples",
      blocks: [
        {
          type: "text",
          text: r`Afastando o pêndulo de um ângulo $\theta$, a componente do peso ao longo do arco, $mg\sin\theta$, puxa de volta. Para ângulos pequenos, $\sin\theta\approx\theta$ (em radianos), e a força fica **proporcional ao deslocamento**: é MHS.`,
        },
        {
          type: "formula",
          title: "Pêndulo simples",
          text: r`$$\ddot\theta=-\frac gL\sin\theta\approx-\frac gL\theta,\qquad T=2\pi\sqrt{\frac Lg}$$ Vale para ângulos pequenos (até uns $15°$). Não depende da massa.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "pêndulo mais pesado oscila mais devagar?" Não: a massa cancela, como na queda livre. Só o **comprimento** e o **$g$** importam. E $L$ vai do ponto de suspensão até o **centro** da massa.`,
        },
        {
          type: "list",
          items: [
            r`**$g$ efetivo:** num elevador acelerando para cima com $a$, use $g+a$; para baixo, $g-a$. Num carro acelerando para o lado, $\sqrt{g^2+a^2}$.`,
            r`**Medir $g$:** cronometre várias oscilações, ache $T$ e use $g=\frac{4\pi^2L}{T^2}$.`,
          ],
        },
      ],
    },
    {
      id: "fisico",
      title: "Pêndulo físico e de torção",
      blocks: [
        {
          type: "text",
          text: r`Quando o corpo que balança não é uma "bolinha na ponta do fio" (uma barra, um aro, um disco), use torque: o peso, aplicado no centro de massa a uma distância $d$ do eixo, faz $\tau=-mgd\sin\theta$. Com $\tau=I\ddot\theta$, sai o MHS com $\omega^2=\frac{mgd}{I}$.`,
        },
        {
          type: "formula",
          title: "Pêndulo físico e de torção",
          text: r`$$T=2\pi\sqrt{\frac{I}{mgd}},\qquad T_{\text{torção}}=2\pi\sqrt{\frac{I}{\kappa}}$$ $d$ é a distância do eixo ao centro de massa; $\kappa$ é a constante de torção do fio ($\tau=-\kappa\theta$).`,
        },
        {
          type: "warning",
          text: r`$I$ é o momento de inércia em relação ao **eixo de suspensão**, não ao centro de massa. Use eixos paralelos: $I=I_{cm}+md^2$.`,
        },
        {
          type: "example",
          statement: r`Barra de $1$ m pendurada pela ponta. Período ($g=9{,}8$)?`,
          steps: [r`$I=\frac13mL^2$, $d=\frac L2$.`, r`$T=2\pi\sqrt{\frac{2L}{3g}}=2\pi\sqrt{0{,}068}$.`],
          answer: r`$T\approx1{,}64$ s`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Pêndulo de $1$ m ($g=9{,}8$). Período?`, r`$2\pi\sqrt{L/g}$.`, [r`$\sqrt{\frac{1}{9{,}8}}\approx0{,}319$ s.`, r`$T=2\pi\cdot0{,}319\approx2{,}0$ s.`], r`$\approx2{,}0$ s`, {
        takeaway: r`Pêndulo de $1$ m: período de cerca de $2$ s.`,
      }),
      exm(r`Comprimento quadruplica: período?`, r`$\sqrt L$.`, [r`$T\propto\sqrt L$: fator $4$ no comprimento, fator $2$ no período.`], r`Dobra`, {
        takeaway: r`$T\propto\sqrt L$.`,
      }),
      exm(r`Massa dobra: período?`, r`Não depende da massa.`, [r`A massa aparece na força ($mg\sin\theta$) e na inércia ($m\ddot s$) e cancela.`], r`Não muda`, {
        takeaway: r`Pêndulo simples: massa não importa.`,
      }),
      exm(r`Pêndulo na Lua ($g$ seis vezes menor): período?`, r`$1/\sqrt g$.`, [r`$T\propto\frac1{\sqrt g}$: $g$ seis vezes menor ⟹ $T$ multiplicado por $\sqrt6\approx2{,}45$.`], r`$\approx2{,}45$ vezes maior`, {
        takeaway: r`Gravidade menor, pêndulo mais lento.`,
      }),
      exm(r`Comprimento de um pêndulo com $T=2$ s ($g=9{,}8$).`, r`$L=\frac{gT^2}{4\pi^2}$.`, [r`Isole $L$ em $T^2=4\pi^2\frac Lg$: $L=\frac{gT^2}{4\pi^2}$.`, r`$L=\frac{9{,}8\cdot4}{39{,}5}\approx0{,}99$ m.`], r`$\approx0{,}99$ m`, {
        takeaway: r`Eleve ao quadrado e isole.`,
      }),
    ],
    [
      exm(r`Pêndulo de $0{,}5$ m oscila $20$ vezes em $28{,}4$ s. Valor de $g$?`, r`$T=1{,}42$ s.`, [r`Período: $\frac{28{,}4}{20}=1{,}42$ s; $T^2=2{,}016$.`, r`$g=\frac{4\pi^2L}{T^2}=\frac{39{,}5\cdot0{,}5}{2{,}016}\approx9{,}79$ m/s².`], r`$\approx9{,}79$ m/s²`, {
        takeaway: r`Cronometrar várias oscilações reduz o erro na medida.`,
      }),
      exm(r`Pêndulo num elevador acelerando para cima a $a$. Período?`, r`$g$ efetivo.`, [r`No referencial do elevador, além do peso há uma "força fictícia" $ma$ para baixo: tudo se passa como se a gravidade fosse $g+a$.`, r`$T=2\pi\sqrt{\frac L{g+a}}$: oscila mais rápido.`], r`$2\pi\sqrt{L/(g+a)}$`, {
        takeaway: r`Referencial acelerado: troque $g$ pelo $g$ efetivo.`,
      }),
      exm(r`Aro de raio $R$ pendurado num prego pela borda. Período?`, r`$I=2mR^2$, $d=R$.`, [r`O CM do aro é o centro: $d=R$.`, r`Eixos paralelos: $I=mR^2+mR^2=2mR^2$.`, r`$T=2\pi\sqrt{\frac{2mR^2}{mgR}}=2\pi\sqrt{\frac{2R}g}$.`], r`$2\pi\sqrt{2R/g}$`, {
        takeaway: r`Pêndulo físico: $I$ no eixo de suspensão, $d$ até o CM.`,
      }),
      exm(r`Velocidade máxima de um pêndulo de $1$ m com amplitude de $0{,}1$ rad ($g=9{,}8$).`, r`$v=L\theta_0\omega$.`, [r`Amplitude ao longo do arco: $A=L\theta_0=0{,}1$ m. $\omega=\sqrt{g/L}\approx3{,}13$ rad/s.`, r`$v_{max}=A\omega=0{,}1\cdot3{,}13\approx0{,}31$ m/s.`], r`$\approx0{,}31$ m/s`, {
        pitfalls: [r`Confundir o $\omega$ da oscilação com a velocidade angular da corda.`],
        takeaway: r`Amplitude no arco: $L\theta_0$.`,
      }),
      exm(r`Pêndulo de torção com disco de $I=0{,}01$ kg·m² e $T=2$ s. Constante de torção?`, r`$\kappa=\frac{4\pi^2I}{T^2}$.`, [r`Isole $\kappa$ em $T=2\pi\sqrt{I/\kappa}$.`, r`$\kappa=\frac{39{,}5\cdot0{,}01}{4}\approx0{,}099$ N·m/rad.`], r`$\approx0{,}099$ N·m/rad`, {
        takeaway: r`Torção: $I$ faz o papel da massa, $\kappa$ o da mola.`,
      }),
    ],
    [
      exm(r`Relógio de pêndulo acerta ao nível do mar. No alto de uma montanha, $g$ é $0{,}1\%$ menor. Atrasa quanto por dia?`, r`$\frac{\Delta T}T=\frac12\frac{\Delta g}g$.`, [r`$T\propto g^{-1/2}$: variação relativa de $T$ é metade da de $g$ (com sinal trocado): $+0{,}05\%=5\times10^{-4}$.`, r`Período maior, relógio atrasa: $5\times10^{-4}\cdot86\,400\approx43$ s.`], r`$\approx43$ s por dia`, {
        takeaway: r`Para potência $n$, a variação relativa é $n$ vezes a original.`,
      }),
      exm(r`Barra de comprimento $L$ pendurada a uma distância $d$ do centro. Que $d$ dá o menor período?`, r`$T\propto\sqrt{\frac{L^2/12+d^2}{d}}$.`, [r`$I=\frac{mL^2}{12}+md^2$, então $T\propto\sqrt{\frac{L^2}{12d}+d}$.`, r`Minimize $f(d)=\frac{L^2}{12d}+d$: $f'=-\frac{L^2}{12d^2}+1=0\Rightarrow d^2=\frac{L^2}{12}$.`], r`$d=L/\sqrt{12}\approx0{,}29L$`, {
        takeaway: r`Muito perto do CM, $d$ pequeno deixa lento; muito longe, $I$ grande deixa lento.`,
      }),
      exm(r`Comprimento equivalente de um pêndulo físico.`, r`Compare com $2\pi\sqrt{L/g}$.`, [r`Iguale $2\pi\sqrt{\frac{I}{mgd}}=2\pi\sqrt{\frac{L_{eq}}{g}}$.`, r`$L_{eq}=\frac{I}{md}$.`], r`$L_{eq}=I/(md)$`, {
        takeaway: r`Todo pêndulo físico equivale a um simples de comprimento $\frac{I}{md}$.`,
      }),
      exm(r`Pêndulo num vagão acelerando horizontalmente a $a$. Período?`, r`$g_{ef}=\sqrt{g^2+a^2}$.`, [r`No vagão, a "gravidade" efetiva é a soma vetorial de $g$ para baixo e $a$ para trás: módulo $\sqrt{g^2+a^2}$.`, r`O pêndulo fica inclinado nessa direção e oscila em torno dela.`], r`$2\pi\sqrt{L/\sqrt{g^2+a^2}}$`, {
        takeaway: r`$g$ efetivo é vetorial.`,
      }),
      exm(r`Disco de raio $R$ pendurado por um ponto a $R/2$ do centro. Período?`, r`$I=\frac12mR^2+m\frac{R^2}4$.`, [r`Eixos paralelos: $I=\frac12mR^2+m\left(\frac R2\right)^2=\frac34mR^2$; $d=\frac R2$.`, r`$T=2\pi\sqrt{\frac{\frac34mR^2}{mg\frac R2}}=2\pi\sqrt{\frac{3R}{2g}}$.`], r`$2\pi\sqrt{3R/(2g)}$`, {
        takeaway: r`Eixos paralelos é o passo que mais cai em prova.`,
      }),
    ],
    [
      exm(r`Correção de amplitude: $T\approx T_0\left(1+\frac{\theta_0^2}{16}\right)$. Erro para $\theta_0=20°$?`, r`$\theta_0=0{,}349$ rad.`, [r`Em radianos: $20°=0{,}349$; $\theta_0^2=0{,}122$.`, r`$\frac{0{,}122}{16}\approx0{,}0076$: o período é $0{,}76\%$ maior.`], r`$\approx0{,}76\%$ a mais`, {
        pitfalls: [r`Usar o ângulo em graus.`],
        takeaway: r`Ângulos pequenos dão erro pequeno: a aproximação é boa até uns $15°$–$20°$.`,
      }),
      exm(r`Pêndulo de Foucault: por que o plano de oscilação gira?`, r`Rotação da Terra.`, [r`As forças no pêndulo (peso e tração) estão no plano de oscilação: nada o tira desse plano.`, r`O plano fica fixo em relação às estrelas; quem gira por baixo é a Terra.`], r`A Terra gira sob o plano de oscilação`, {
        takeaway: r`Foucault é uma prova visual de que a Terra gira.`,
      }),
      exm(r`Período de Foucault numa latitude $\lambda$.`, r`Componente da rotação na vertical.`, [r`Só a componente da rotação da Terra ao longo da vertical local gira o plano: $\Omega\sin\lambda$.`, r`Período: $\frac{24\text{ h}}{\sin\lambda}$.`], r`$24\text{ h}/\sin\lambda$ (no polo, $24$ h; no Rio, $\approx62$ h)`, {
        takeaway: r`No equador não gira; no polo, uma volta por dia.`,
      }),
      exm(r`Pêndulo de $L=1$ m solto de $90°$. Período é maior ou menor que $2$ s?`, r`Amplitude grande.`, [r`Com ângulo grande, $\sin\theta<\theta$: a força restauradora é menor que a do MHS, e o pêndulo demora mais.`, r`O cálculo exato dá $\approx1{,}18T_0\approx2{,}37$ s.`], r`Maior ($\approx2{,}37$ s)`, {
        takeaway: r`Amplitude grande, período maior que $2\pi\sqrt{L/g}$.`,
      }),
      exm(r`Mostre que um pêndulo físico tem o mesmo período quando pendurado pelo centro de oscilação (a $L_{eq}$ do eixo).`, r`Eixos paralelos: $I=I_{cm}+md^2$.`, [r`$L_{eq}=\frac{I_{cm}+md^2}{md}=d+\frac{I_{cm}}{md}$.`, r`Pendurando no centro de oscilação, a distância ao CM passa a ser $d'=\frac{I_{cm}}{md}$.`, r`$L'_{eq}=d'+\frac{I_{cm}}{md'}=d'+d=L_{eq}$.`], r`$L'_{eq}=L_{eq}$ (pêndulo reversível de Kater)`, {
        takeaway: r`O pêndulo de Kater mede $g$ sem precisar saber $I$.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f2MHAForcadas: Lesson = {
  slug: "mha-e-oscilacoes-forcadas",
  title: "MHA e Oscilações Forçadas",
  summary: "Movimento harmônico amortecido, regimes subamortecido, crítico e superamortecido, oscilações forçadas e ressonância.",
  goals: [
    "Escrever a solução do oscilador amortecido",
    "Classificar o regime de amortecimento",
    "Calcular a amplitude forçada e a ressonância",
  ],
  sections: [
    {
      id: "amortecido",
      title: "Amortecimento",
      blocks: [
        {
          type: "text",
          text: r`Na vida real, todo balanço para. O ar e o atrito tiram energia. O modelo mais simples é uma força **proporcional à velocidade**, $-bv$: quanto mais rápido, mais freia. Isso dá o **MHA** (movimento harmônico amortecido).`,
        },
        {
          type: "formula",
          title: "Oscilador amortecido",
          text: r`$$m\ddot x+b\dot x+kx=0,\qquad x=Ae^{-bt/2m}\cos(\omega't+\phi),\qquad \omega'=\sqrt{\omega_0^2-\left(\frac{b}{2m}\right)^2}$$`,
        },
        {
          type: "text",
          text: r`Leia a solução em duas partes: o $\cos$ é a oscilação (um pouco mais lenta que a natural, $\omega'<\omega_0$) e o $e^{-bt/2m}$ é um "envelope" que vai encolhendo a amplitude.`,
        },
        {
          type: "list",
          items: [
            r`**Subamortecido** ($b<2m\omega_0$): oscila com amplitude caindo exponencialmente.`,
            r`**Crítico** ($b=2m\omega_0$): volta ao equilíbrio o mais rápido possível sem oscilar (amortecedores de carro).`,
            r`**Superamortecido** ($b>2m\omega_0$): volta devagar, sem oscilar.`,
            r`Fator de qualidade: $Q=\frac{m\omega_0}{b}$; a energia cai como $e^{-bt/m}$.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** a amplitude cai com $e^{-bt/2m}$, mas a **energia** cai com $e^{-bt/m}$ (o dobro da taxa), porque $E\propto A^2$. Para classificar o regime, compare $b$ com $2\sqrt{km}$, que é o mesmo que $2m\omega_0$.`,
        },
      ],
    },
    {
      id: "forcadas",
      title: "Oscilações forçadas e ressonância",
      blocks: [
        {
          type: "text",
          text: r`Agora alguém empurra o oscilador periodicamente, com frequência $\omega$ (como empurrar uma criança no balanço). Depois de um tempo, o sistema "esquece" como começou e passa a oscilar **na frequência de quem empurra**, não na dele.`,
        },
        {
          type: "formula",
          title: "Amplitude forçada",
          text: r`$$m\ddot x+b\dot x+kx=F_0\cos\omega t,\qquad A=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+(b\omega/m)^2}}$$ Depois do transiente, o sistema oscila na frequência da força. A amplitude é máxima perto de $\omega=\omega_0$: **ressonância**.`,
        },
        {
          type: "list",
          items: [
            r`**Longe da ressonância:** o termo $(\omega_0^2-\omega^2)^2$ domina e o amortecimento quase não importa.`,
            r`**Na ressonância:** esse termo zera e quem limita a amplitude é só o $b$: $A=\frac{F_0}{b\omega_0}$.`,
            r`**$Q$ alto** (pouco amortecimento): pico alto e estreito, $\Delta\omega\approx\frac{\omega_0}{Q}$.`,
          ],
        },
        {
          type: "example",
          statement: r`Massa de $1$ kg, $k=100$ N/m, $b=2$ kg/s. Frequência amortecida e tempo para a amplitude cair à metade?`,
          steps: [r`$\omega_0=10$; $\frac{b}{2m}=1$; $\omega'=\sqrt{99}=9{,}95$ rad/s.`, r`$e^{-t}=\frac12$: $t=\ln2$.`],
          answer: r`$\omega'\approx9{,}95$ rad/s e $t\approx0{,}69$ s`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`O que é ressonância?`, r`Frequência da força.`, [r`Uma força periódica transfere energia ao oscilador. Quando ela empurra no mesmo ritmo natural do sistema, cada empurrão chega "na hora certa" e a energia se acumula.`], r`Amplitude máxima com força na frequência natural`, {
        takeaway: r`Ressonância: força no ritmo natural ⟹ amplitude máxima.`,
      }),
      exm(r`Amortecedor de carro deve trabalhar em qual regime?`, r`Voltar rápido sem pular.`, [r`Subamortecido: o carro ficaria quicando. Superamortecido: demoraria para voltar e acumularia buracos.`, r`O crítico volta ao equilíbrio no menor tempo sem oscilar.`], r`Crítico (ou perto dele)`, {
        takeaway: r`Crítico = mais rápido sem oscilar.`,
      }),
      exm(r`No subamortecido, como cai a amplitude?`, r`Exponencial.`, [r`A amplitude é o envelope $Ae^{-bt/2m}$: cai a mesma **fração** a cada intervalo de tempo igual.`], r`Exponencialmente`, {
        takeaway: r`Amortecimento viscoso: decaimento exponencial.`,
      }),
      exm(r`$m=2$ kg, $k=50$ N/m. Valor de $b$ para amortecimento crítico.`, r`$b=2\sqrt{km}$.`, [r`Crítico: $b=2m\omega_0=2\sqrt{km}$.`, r`$b=2\sqrt{50\cdot2}=2\cdot10=20$ kg/s.`], r`$20$ kg/s`, {
        takeaway: r`$b_{crit}=2\sqrt{km}$.`,
      }),
      exm(r`Em regime permanente, com que frequência oscila um sistema forçado?`, r`Frequência da força.`, [r`A parte "natural" do movimento morre com o amortecimento (transiente).`, r`Sobra a resposta à força, que tem a frequência dela.`], r`A frequência da força`, {
        pitfalls: [r`Responder a frequência natural $\omega_0$.`],
        takeaway: r`Forçado: oscila no ritmo de quem força.`,
      }),
    ],
    [
      exm(r`$m=0{,}5$ kg, $b=0{,}1$ kg/s. Tempo para a amplitude cair a $1/e$.`, r`$\frac{2m}{b}$.`, [r`$e^{-bt/2m}=e^{-1}$ quando $\frac{bt}{2m}=1$.`, r`$t=\frac{2m}{b}=\frac{1}{0{,}1}=10$ s.`], r`$10$ s`, {
        takeaway: r`Tempo característico da amplitude: $\frac{2m}{b}$.`,
      }),
      exm(r`Energia de um oscilador cai à metade em $5$ s. E a amplitude, em quanto tempo cai à metade?`, r`$E\propto A^2$.`, [r`Energia à metade ⟹ amplitude a $\frac1{\sqrt2}$ em $5$ s.`, r`Para a amplitude cair a $\frac12=\left(\frac{1}{\sqrt2}\right)^2$, são dois desses intervalos: $10$ s.`], r`$10$ s`, {
        pitfalls: [r`Responder $5$ s, como se amplitude e energia caíssem juntas.`],
        takeaway: r`A amplitude decai na metade da taxa da energia.`,
      }),
      exm(r`$m=1$, $k=16$, $b=10$. Qual o regime?`, r`Compare $b$ com $2\sqrt{km}=8$.`, [r`$b_{crit}=2\sqrt{16\cdot1}=8$.`, r`$b=10>8$: amortecimento maior que o crítico.`], r`Superamortecido`, {
        takeaway: r`$b<b_{crit}$ oscila; $b=b_{crit}$ crítico; $b>b_{crit}$ superamortecido.`,
      }),
      exm(r`Fator $Q$ de $m=1$ kg, $\omega_0=20$ rad/s, $b=0{,}5$ kg/s.`, r`$\frac{m\omega_0}{b}$.`, [r`$Q=\frac{1\cdot20}{0{,}5}=40$.`, r`Na prática: o oscilador faz da ordem de $Q/\pi\approx13$ oscilações até a energia cair bastante.`], r`$40$`, {
        takeaway: r`$Q$ alto = pouco amortecimento.`,
      }),
      exm(r`Amplitude na ressonância exata ($\omega=\omega_0$) com $F_0=2$ N, $b=0{,}5$, $\omega_0=20$.`, r`$A=\frac{F_0}{b\omega_0}$.`, [r`Em $\omega=\omega_0$, o primeiro termo da raiz zera: $A=\frac{F_0/m}{b\omega_0/m}=\frac{F_0}{b\omega_0}$.`, r`$A=\frac{2}{0{,}5\cdot20}=0{,}2$ m.`], r`$0{,}2$ m`, {
        takeaway: r`Na ressonância, só o amortecimento limita a amplitude.`,
      }),
    ],
    [
      exm(r`Força de $1$ N a $\omega=5$ rad/s em $m=1$ kg, $k=100$ N/m, $b$ desprezível. Amplitude?`, r`$\frac{F_0/m}{|\omega_0^2-\omega^2|}$.`, [r`$\omega_0^2=100$; $\omega^2=25$.`, r`Sem $b$: $A=\frac{1}{|100-25|}=\frac1{75}\approx0{,}013$ m.`], r`$\approx1{,}3$ cm`, {
        takeaway: r`Longe da ressonância, o amortecimento pode ser ignorado.`,
      }),
      exm(r`Uma ponte tem frequência natural de $2$ Hz. Soldados devem marchar em passo cadenciado sobre ela?`, r`Ressonância.`, [r`Passos cadenciados empurram a ponte periodicamente, com frequência típica perto de $2$ Hz.`, r`Isso pode entrar em ressonância e acumular amplitude perigosa.`], r`Não: devem quebrar o passo`, {
        takeaway: r`Estruturas evitam forças periódicas na frequência natural delas.`,
      }),
      exm(r`Mostre que, para $b$ pequeno, a energia decai como $e^{-bt/m}$.`, r`$E\propto A^2$.`, [r`$E=\frac12kA(t)^2$ com $A(t)=A_0e^{-bt/2m}$.`, r`$A^2\propto e^{-2bt/2m}=e^{-bt/m}$.`], r`$E=E_0e^{-bt/m}$`, {
        takeaway: r`Elevar ao quadrado dobra o expoente.`,
      }),
      exm(r`Decremento logarítmico: razão entre amplitudes sucessivas é $1{,}2$. Ache $\frac{b}{2m}$ se $T=0{,}5$ s.`, r`$\ln\frac{A_n}{A_{n+1}}=\frac{b}{2m}T$.`, [r`Entre dois picos passa um período: $\frac{A_n}{A_{n+1}}=e^{\frac b{2m}T}$.`, r`$\frac b{2m}=\frac{\ln1{,}2}{0{,}5}=\frac{0{,}182}{0{,}5}\approx0{,}36$ s⁻¹.`], r`$\approx0{,}36$ s⁻¹`, {
        takeaway: r`Razão entre picos sucessivos mede o amortecimento.`,
      }),
      exm(r`Largura da ressonância: mostre que $\Delta\omega\approx\frac{\omega_0}{Q}$ (meia potência).`, r`Perto de $\omega_0$: $\omega_0^2-\omega^2\approx2\omega_0\delta$.`, [r`Escreva $\omega=\omega_0+\delta$, com $\delta$ pequeno: $\omega_0^2-\omega^2\approx-2\omega_0\delta$.`, r`A potência cai à metade quando os dois termos da raiz ficam iguais: $2\omega_0|\delta|=\frac{b\omega_0}{m}\Rightarrow|\delta|=\frac{b}{2m}$.`, r`Largura total: $\Delta\omega=2|\delta|=\frac bm=\frac{\omega_0}Q$.`], r`$\Delta\omega=\omega_0/Q$`, {
        takeaway: r`$Q$ alto ⟹ ressonância estreita.`,
      }),
    ],
    [
      exm(r`Defasagem entre força e deslocamento na ressonância.`, r`$\tan\delta=\frac{b\omega/m}{\omega_0^2-\omega^2}$.`, [r`Em $\omega=\omega_0$ o denominador zera: $\tan\delta\to\infty$, $\delta=90°$.`, r`O deslocamento fica um quarto de ciclo atrás da força, então a força fica **em fase com a velocidade**: a transferência de energia é máxima.`], r`$90°$ (o deslocamento atrasa um quarto de ciclo)`, {
        takeaway: r`Na ressonância, força em fase com a velocidade.`,
      }),
      exm(r`Frequência de máxima amplitude com amortecimento.`, r`Minimize o denominador.`, [r`Minimize $f(\omega^2)=(\omega_0^2-\omega^2)^2+\frac{b^2}{m^2}\omega^2$ em relação a $\omega^2$.`, r`$-2(\omega_0^2-\omega^2)+\frac{b^2}{m^2}=0\Rightarrow\omega_r^2=\omega_0^2-\frac{b^2}{2m^2}$.`], r`$\omega_r=\sqrt{\omega_0^2-b^2/(2m^2)}$, um pouco abaixo de $\omega_0$`, {
        takeaway: r`Com amortecimento, o pico de amplitude fica um pouco abaixo de $\omega_0$.`,
      }),
      exm(r`Potência média absorvida na ressonância: $\bar P=\frac{F_0^2}{2b}$. Mostre.`, r`$v_{max}=A\omega_0$ e $P=bv^2$ em média.`, [r`Em regime permanente, a potência que a força dá é a que o amortecimento dissipa: $P=bv^2$.`, r`Na ressonância, $A=\frac{F_0}{b\omega_0}$, então $v_{max}=A\omega_0=\frac{F_0}{b}$.`, r`Média de $v^2$ é $\frac12v_{max}^2$: $\bar P=\frac12b\frac{F_0^2}{b^2}=\frac{F_0^2}{2b}$.`], r`$\bar P=F_0^2/(2b)$`, {
        takeaway: r`Regime permanente: potência recebida = potência dissipada.`,
      }),
      exm(r`Solução do caso crítico: $x=(A+Bt)e^{-\omega_0t}$. Verifique.`, r`Substitua na equação com $b=2m\omega_0$.`, [r`Com $b=2m\omega_0$, a equação fica $\ddot x+2\omega_0\dot x+\omega_0^2x=0$, cuja equação característica $(\lambda+\omega_0)^2=0$ tem raiz dupla.`, r`Raiz dupla dá as soluções $e^{-\omega_0t}$ e $te^{-\omega_0t}$; substituindo, tudo cancela.`], r`Satisfaz a equação (raiz dupla $-\omega_0$)`, {
        takeaway: r`Raiz dupla: a segunda solução ganha um fator $t$.`,
      }),
      exm(r`Uma taça quebra com a voz de um cantor. Por que é preciso uma nota precisa e sustentada?`, r`$Q$ alto.`, [r`A taça amortece pouco: $Q$ alto, ressonância muito estreita. Fora da frequência exata, quase nada acontece.`, r`Com $Q$ alto, a energia cresce devagar, ciclo a ciclo: a nota precisa durar para a amplitude chegar ao ponto de quebra.`], r`Ressonância estreita ($Q$ alto) que precisa de tempo para crescer`, {
        takeaway: r`$Q$ alto: pico estreito e alto, mas lento para encher.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f2IntroOndas: Lesson = {
  slug: "introducao-a-ondas",
  title: "Introdução a Ondas",
  summary: "Ondas mecânicas, transversais e longitudinais, comprimento de onda, frequência, velocidade e função de onda.",
  goals: [
    "Classificar ondas",
    "Relacionar velocidade, frequência e comprimento de onda",
    "Escrever e interpretar a função de onda harmônica",
  ],
  sections: [
    {
      id: "ondas",
      title: "O que é uma onda",
      blocks: [
        {
          type: "text",
          text: r`Pense na "ola" de um estádio: cada pessoa só levanta e senta no lugar, mas a ola dá a volta no estádio. Uma **onda** é isso: uma perturbação que viaja, transportando energia e momento, **sem transportar matéria**. Cada pedaço do meio só oscila em torno de onde estava.`,
        },
        {
          type: "list",
          items: [
            r`**Mecânicas** precisam de um meio (som, corda, água); **eletromagnéticas** (luz) não.`,
            r`**Transversais:** o meio vibra **perpendicular** à propagação (corda, ola).`,
            r`**Longitudinais:** o meio vibra **na mesma direção** da propagação, em compressões e rarefações (som, mola empurrada).`,
          ],
        },
      ],
    },
    {
      id: "harmonica",
      title: "Onda harmônica",
      blocks: [
        {
          type: "formula",
          title: "Onda harmônica",
          text: r`$$y(x,t)=A\sin(kx-\omega t+\phi),\qquad k=\frac{2\pi}{\lambda},\quad \omega=2\pi f,\quad v=\lambda f=\frac\omega k$$ $kx-\omega t$: onda indo para $+x$; $kx+\omega t$: para $-x$.`,
        },
        {
          type: "list",
          items: [
            r`**$\lambda$ (comprimento de onda):** distância entre duas cristas, uma "foto" da onda. **$T$ (período):** tempo para um ponto fazer uma oscilação, um "vídeo" num ponto fixo.`,
            r`**$v=\lambda f$:** em um período, a onda anda exatamente um comprimento de onda.`,
            r`**Ler a equação:** o número na frente de $x$ é $k$; o da frente de $t$ é $\omega$; $v=\frac\omega k$. O sinal entre eles dá o sentido.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** a velocidade da **onda** ($v=\omega/k$) não é a velocidade de um **ponto do meio** subindo e descendo ($v_y$, que chega a $A\omega$). São coisas diferentes: uma onda numa corda pode andar a $100$ m/s com os pontos da corda se mexendo a $1$ m/s.`,
        },
        {
          type: "warning",
          text: r`A frequência é fixada pela **fonte**; a velocidade, pelo **meio**. Ao mudar de meio, a frequência fica e o comprimento de onda muda ($\lambda=v/f$).`,
        },
        {
          type: "example",
          statement: r`$y=0{,}02\sin(4x-20t)$ (SI). Amplitude, $\lambda$, $f$ e velocidade.`,
          steps: [r`$A=0{,}02$ m; $\lambda=\frac{2\pi}4=1{,}57$ m.`, r`$f=\frac{20}{2\pi}=3{,}18$ Hz; $v=\frac{20}{4}=5$ m/s.`],
          answer: r`$A=2$ cm, $\lambda\approx1{,}57$ m, $f\approx3{,}2$ Hz, $v=5$ m/s para $+x$`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Onda com $f=50$ Hz e $\lambda=2$ m. Velocidade?`, r`$\lambda f$.`, [r`$v=\lambda f=2\cdot50=100$ m/s.`], r`$100$ m/s`, {
        takeaway: r`$v=\lambda f$, a equação mais usada de ondas.`,
      }),
      exm(r`O som é onda transversal ou longitudinal?`, r`Direção de vibração.`, [r`No som, as moléculas do ar vão e voltam na mesma direção em que o som anda, formando compressões e rarefações.`], r`Longitudinal`, {
        takeaway: r`Som no ar: longitudinal. Corda: transversal.`,
      }),
      exm(r`Som a $340$ m/s com $f=170$ Hz. Comprimento de onda?`, r`$v/f$.`, [r`$\lambda=\frac vf=\frac{340}{170}=2$ m.`], r`$2$ m`, {
        takeaway: r`$\lambda=v/f$.`,
      }),
      exm(r`Ondas transportam matéria?`, r`Energia.`, [r`Cada pedaço do meio só oscila em torno da sua posição; o que viaja é a perturbação.`, r`Uma boia no mar sobe e desce, mas não vai embora com a onda.`], r`Não, transportam energia`, {
        takeaway: r`Onda leva energia, não matéria.`,
      }),
      exm(r`Período de uma onda de $25$ Hz.`, r`$1/f$.`, [r`$T=\frac1f=\frac1{25}=0{,}04$ s.`], r`$0{,}04$ s`, {
        takeaway: r`$T=1/f$.`,
      }),
    ],
    [
      exm(r`$y=0{,}05\sin(2\pi x+10\pi t)$. Sentido e velocidade.`, r`$+\omega t$.`, [r`Sinal $+$ entre $kx$ e $\omega t$: anda para $-x$.`, r`$k=2\pi$, $\omega=10\pi$: $v=\frac\omega k=\frac{10\pi}{2\pi}=5$ m/s.`], r`$5$ m/s para $-x$`, {
        takeaway: r`Sinais opostos ($kx-\omega t$): $+x$. Sinais iguais: $-x$.`,
      }),
      exm(r`Velocidade máxima de um ponto da corda na onda anterior.`, r`$A\omega$.`, [r`Cada ponto faz um MHS com amplitude $A$ e frequência angular $\omega$: $v_{y,max}=A\omega$.`, r`$0{,}05\cdot10\pi\approx1{,}57$ m/s.`], r`$\approx1{,}57$ m/s`, {
        pitfalls: [r`Responder $5$ m/s, a velocidade da onda.`],
        takeaway: r`Ponto do meio: $A\omega$. Onda: $\omega/k$.`,
      }),
      exm(r`Som passa do ar ($340$ m/s) para a água ($1480$ m/s) com $500$ Hz. Novos $f$ e $\lambda$?`, r`$f$ fica.`, [r`A frequência é imposta pela fonte (cada crista que chega gera uma crista do outro lado): continua $500$ Hz.`, r`Muda a velocidade, então muda $\lambda$: $\lambda=\frac{1480}{500}=2{,}96$ m.`], r`$500$ Hz e $2{,}96$ m`, {
        takeaway: r`Mudou de meio: $f$ fica, $v$ e $\lambda$ mudam.`,
      }),
      exm(r`Ondas no mar com $\lambda=20$ m passam a cada $4$ s. Velocidade?`, r`$\lambda/T$.`, [r`"Passam a cada $4$ s" é o período. Em um período a onda anda um $\lambda$.`, r`$v=\frac{20}{4}=5$ m/s.`], r`$5$ m/s`, {
        takeaway: r`$v=\lambda/T$.`,
      }),
      exm(r`Escreva a onda com $A=1$ cm, $\lambda=0{,}5$ m, $f=10$ Hz, indo para $+x$.`, r`$k=4\pi$, $\omega=20\pi$.`, [r`$k=\frac{2\pi}{0{,}5}=4\pi$ rad/m; $\omega=2\pi\cdot10=20\pi$ rad/s.`, r`Para $+x$, sinais opostos; amplitude em metros: $y=0{,}01\sin(4\pi x-20\pi t)$.`], r`$y=0{,}01\sin(4\pi x-20\pi t)$`, {
        takeaway: r`Monte a onda achando $k$ e $\omega$ e escolhendo o sinal.`,
      }),
    ],
    [
      exm(r`Defasagem entre dois pontos separados por $0{,}25$ m numa onda de $\lambda=1$ m.`, r`$k\Delta x$.`, [r`Um $\lambda$ inteiro corresponde a $2\pi$ de fase.`, r`$\Delta\phi=k\Delta x=2\pi\cdot\frac{0{,}25}{1}=\frac\pi2$.`], r`$\pi/2$`, {
        takeaway: r`Defasagem $=2\pi\cdot\frac{\Delta x}{\lambda}$.`,
      }),
      exm(r`Mostre que $y=f(x-vt)$ satisfaz a equação de onda $\frac{\partial^2y}{\partial t^2}=v^2\frac{\partial^2y}{\partial x^2}$.`, r`Regra da cadeia.`, [r`Chame $u=x-vt$. Então $\partial_xu=1$ e $\partial_tu=-v$.`, r`$\partial_x^2y=f''$ e $\partial_t^2y=(-v)^2f''=v^2f''$.`, r`Logo $\partial_t^2y=v^2\partial_x^2y$.`], r`Satisfaz para qualquer $f$`, {
        takeaway: r`Qualquer forma que desliza sem deformar é solução da equação de onda.`,
      }),
      exm(r`Pulso $y=\frac{0{,}1}{1+(x-2t)^2}$. Velocidade e sentido?`, r`Forma $f(x-vt)$.`, [r`$x$ e $t$ só aparecem na combinação $x-2t$: é $f(x-vt)$ com $v=2$.`, r`O pico (onde $x-2t=0$) está em $x=2t$: anda para $+x$.`], r`$2$ m/s para $+x$`, {
        takeaway: r`Procure a combinação $x\mp vt$ para achar velocidade e sentido.`,
      }),
      exm(r`Morcego emite $50$ kHz no ar ($340$ m/s). Menor objeto que "vê" (ordem de $\lambda$)?`, r`$\lambda=v/f$.`, [r`$\lambda=\frac{340}{50\,000}\approx6{,}8\times10^{-3}$ m.`, r`Objetos muito menores que $\lambda$ quase não refletem a onda.`], r`$\approx7$ mm`, {
        takeaway: r`Uma onda só "enxerga" detalhes do tamanho do seu $\lambda$ ou maiores.`,
      }),
      exm(r`Raio cai a $1{,}7$ km de distância. Quanto tempo depois do clarão ouvimos o trovão?`, r`Luz chega quase instantânea.`, [r`A luz leva microssegundos: conte o tempo do som.`, r`$t=\frac{1700}{340}=5$ s.`], r`$5$ s`, {
        takeaway: r`Regra prática: cada $3$ s entre clarão e trovão ≈ $1$ km.`,
      }),
    ],
    [
      exm(r`Por que, num tsunami, a onda cresce perto da costa?`, r`Em águas rasas, $v=\sqrt{gh}$.`, [r`Perto da costa a profundidade $h$ cai, e a velocidade cai junto.`, r`A frente da onda freia enquanto o resto ainda chega rápido: a energia se acumula numa região menor, e a altura cresce.`], r`Velocidade cai e a energia se concentra numa onda mais alta`, {
        takeaway: r`Mesma energia em menos espaço ⟹ amplitude maior.`,
      }),
      exm(r`Velocidade de um tsunami no oceano com $4000$ m de profundidade ($g=10$).`, r`$\sqrt{gh}$.`, [r`$v=\sqrt{10\cdot4000}=\sqrt{40\,000}=200$ m/s.`], r`$200$ m/s ($720$ km/h)`, {
        takeaway: r`Em mar aberto, tsunamis andam na velocidade de um avião.`,
      }),
      exm(r`Ondas em águas profundas: $v=\sqrt{\frac{g\lambda}{2\pi}}$. Ondas longas andam mais rápido? Que fenômeno isso causa?`, r`$v$ depende de $\lambda$.`, [r`$v$ cresce com $\sqrt\lambda$: sim, ondas longas são mais rápidas.`, r`Quando a velocidade depende de $\lambda$, o meio é **dispersivo**: um pacote misturado se separa com o tempo.`], r`Sim; é dispersão (ondas se separam por comprimento)`, {
        takeaway: r`Dispersão: velocidade depende do comprimento de onda.`,
      }),
      exm(r`Velocidade de grupo para $\omega=\sqrt{gk}$.`, r`$v_g=\frac{d\omega}{dk}$.`, [r`$v_g=\frac{d}{dk}\sqrt{gk}=\frac12\sqrt{\frac gk}$.`, r`A velocidade de fase é $v_f=\frac\omega k=\sqrt{\frac gk}$: então $v_g=\frac{v_f}{2}$.`], r`$v_g=v_f/2$`, {
        takeaway: r`Fase: $\omega/k$. Grupo (energia): $d\omega/dk$.`,
      }),
      exm(r`Uma onda sonora no ar tem $\lambda=0{,}5$ m. Num metal onde o som anda a $5000$ m/s, qual $\lambda$?`, r`Mesma $f=680$ Hz.`, [r`No ar ($343$ m/s): $f=\frac{343}{0{,}5}\approx680$ Hz.`, r`No metal a frequência é a mesma: $\lambda=\frac{5000}{680}\approx7{,}35$ m.`], r`$\approx7{,}35$ m`, {
        takeaway: r`Ache $f$ no primeiro meio e use no segundo.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f2OndasCorda: Lesson = {
  slug: "ondas-e-pulsos-na-corda",
  title: "Ondas e Pulsos na Corda",
  summary: "Velocidade na corda, reflexão em extremidade fixa e livre, transmissão entre cordas e energia transportada.",
  goals: [
    "Calcular a velocidade da onda numa corda",
    "Prever reflexões com e sem inversão",
    "Calcular a potência transportada",
  ],
  sections: [
    {
      id: "velocidade",
      title: "Velocidade na corda",
      blocks: [
        {
          type: "text",
          text: r`A tração é o que puxa cada pedaço da corda de volta; a massa é o que resiste a se mexer. Corda **esticada** e **leve** transmite o pulso rápido; corda **frouxa** e **pesada**, devagar.`,
        },
        {
          type: "formula",
          title: "Velocidade na corda",
          text: r`$$v=\sqrt{\frac{T}{\mu}},\qquad \mu=\frac mL$$ Mais tensão, mais rápido; corda mais pesada, mais lento.`,
        },
        {
          type: "warning",
          text: r`$\mu$ é massa **por metro** (kg/m), não a massa da corda. Converta gramas para kg antes. E aqui $T$ é **tração** (N), não período.`,
        },
        {
          type: "example",
          statement: r`Corda de $2$ m e $10$ g sob tração de $50$ N. Velocidade da onda?`,
          steps: [r`$\mu=0{,}005$ kg/m.`, r`$v=\sqrt{10\,000}$.`],
          answer: r`$100$ m/s`,
        },
      ],
    },
    {
      id: "reflexao",
      title: "Reflexão e transmissão",
      blocks: [
        {
          type: "list",
          items: [
            r`**Extremidade fixa:** o pulso volta **invertido** (a parede puxa a corda para o lado oposto).`,
            r`**Extremidade livre** (anel solto numa haste): volta **sem inverter**.`,
            r`**Junção de duas cordas:** indo para uma mais **densa** (mais lenta), o refletido inverte (parece parede); indo para uma menos densa, não inverte (parece ponta livre). O transmitido **nunca** inverte.`,
          ],
        },
        {
          type: "formula",
          title: "Amplitudes na junção",
          text: r`$$\frac{A_r}{A_i}=\frac{v_2-v_1}{v_2+v_1},\qquad \frac{A_t}{A_i}=\frac{2v_2}{v_1+v_2}$$ Sinal negativo em $A_r$ significa refletido invertido.`,
        },
      ],
    },
    {
      id: "energia",
      title: "Energia transportada",
      blocks: [
        {
          type: "formula",
          title: "Potência transportada",
          text: r`$$\bar P=\tfrac12\mu v\omega^2A^2$$ Proporcional ao quadrado da amplitude e da frequência.`,
        },
        {
          type: "text",
          text: r`De onde vem: cada pedaço da corda faz um MHS com energia $\frac12(\mu\,dx)\omega^2A^2$; a onda "entrega" esses pedaços a uma taxa $v$ metros por segundo.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$T=100$ N e $\mu=0{,}01$ kg/m. Velocidade?`, r`$\sqrt{T/\mu}$.`, [r`$v=\sqrt{\frac{100}{0{,}01}}=\sqrt{10\,000}=100$ m/s.`], r`$100$ m/s`, {
        takeaway: r`$v=\sqrt{T/\mu}$.`,
      }),
      exm(r`Tração quadruplica: velocidade?`, r`$\sqrt T$.`, [r`$v\propto\sqrt T$: fator $4$ vira fator $2$.`], r`Dobra`, {
        takeaway: r`Raiz quadrada: fator $4$ ⟹ fator $2$.`,
      }),
      exm(r`Pulso chega numa extremidade fixa. Como volta?`, r`Fixa.`, [r`O pulso puxa a parede para cima; pela 3ª lei, a parede puxa a corda para baixo e gera um pulso invertido.`], r`Invertido`, {
        takeaway: r`Ponta fixa inverte.`,
      }),
      exm(r`E numa extremidade livre?`, r`Livre.`, [r`A ponta livre sobe mais que o normal (nada a segura) e devolve um pulso do mesmo lado.`], r`Sem inverter`, {
        takeaway: r`Ponta livre não inverte.`,
      }),
      exm(r`Amplitude dobra: potência?`, r`$A^2$.`, [r`$\bar P\propto A^2$: dobrar $A$ multiplica por $4$.`], r`Quadruplica`, {
        takeaway: r`Energia de onda vai com $A^2$.`,
      }),
    ],
    [
      exm(r`Corda de $5$ m e $0{,}2$ kg. Tração para $v=50$ m/s?`, r`$T=\mu v^2$.`, [r`$\mu=\frac{0{,}2}{5}=0{,}04$ kg/m.`, r`$T=\mu v^2=0{,}04\cdot2500=100$ N.`], r`$100$ N`, {
        takeaway: r`Isolando: $T=\mu v^2$.`,
      }),
      exm(r`Tempo para um pulso percorrer uma corda de $10$ m com $T=40$ N e $\mu=0{,}1$ kg/m.`, r`$v=20$.`, [r`$v=\sqrt{\frac{40}{0{,}1}}=20$ m/s.`, r`$t=\frac{10}{20}=0{,}5$ s.`], r`$0{,}5$ s`, {
        takeaway: r`O pulso anda com velocidade constante: $t=L/v$.`,
      }),
      exm(r`Corda fina ligada a uma grossa: pulso vem da fina. O refletido inverte?`, r`Vai para mais densa.`, [r`A grossa é mais densa e mais lenta: para o pulso, ela se parece com uma parede.`, r`Logo o refletido volta invertido.`], r`Sim`, {
        takeaway: r`Para mais densa: inverte. Para menos densa: não inverte.`,
      }),
      exm(r`Potência com $\mu=0{,}05$, $v=40$, $f=60$ Hz, $A=6$ mm.`, r`$\frac12\mu v\omega^2A^2$.`, [r`$\omega=2\pi\cdot60\approx377$ rad/s; $A^2=(0{,}006)^2=3{,}6\times10^{-5}$ m².`, r`$\bar P=0{,}5\cdot0{,}05\cdot40\cdot(377)^2\cdot3{,}6\times10^{-5}\approx5{,}1$ W.`], r`$\approx5{,}1$ W`, {
        pitfalls: [r`Usar $f$ no lugar de $\omega$, ou $A$ em mm.`],
        takeaway: r`Converta tudo para SI e use $\omega=2\pi f$.`,
      }),
      exm(r`Corda de aço ($\rho=7800$ kg/m³) com $1$ mm de diâmetro sob $100$ N. Velocidade?`, r`$\mu=\rho\pi r^2$.`, [r`Massa por metro = densidade × área da seção: $\mu=\rho\pi r^2=7800\cdot\pi(5\times10^{-4})^2=6{,}1\times10^{-3}$ kg/m.`, r`$v=\sqrt{\frac{100}{6{,}1\times10^{-3}}}\approx128$ m/s.`], r`$\approx128$ m/s`, {
        pitfalls: [r`Usar o diâmetro como raio.`],
        takeaway: r`$\mu=\rho A$ para fio de seção $A$.`,
      }),
    ],
    [
      exm(r`Corda pendurada pelo teto (só o próprio peso). Velocidade a uma altura $y$ acima da ponta de baixo?`, r`$T=\mu gy$.`, [r`Num ponto a altura $y$, a tração sustenta o pedaço abaixo, de massa $\mu y$: $T=\mu gy$.`, r`$v=\sqrt{\frac{\mu gy}{\mu}}=\sqrt{gy}$.`], r`$v=\sqrt{gy}$`, {
        takeaway: r`Tração variável ⟹ velocidade variável ao longo da corda.`,
      }),
      exm(r`Tempo para um pulso subir toda essa corda de comprimento $L$.`, r`$\int_0^L\frac{dy}{\sqrt{gy}}$.`, [r`Como $v$ muda, some pedacinhos: $dt=\frac{dy}{v}=\frac{dy}{\sqrt{gy}}$.`, r`$t=\frac1{\sqrt g}\int_0^Ly^{-1/2}dy=\frac{2\sqrt L}{\sqrt g}$.`], r`$2\sqrt{L/g}$`, {
        takeaway: r`Velocidade variável: integre $dt=dy/v$.`,
      }),
      exm(r`Coeficientes na junção de cordas com velocidades $v_1$ e $v_2$: $\frac{A_r}{A_i}=\frac{v_2-v_1}{v_2+v_1}$. Ache-o para $\mu_2=4\mu_1$ (mesma tração).`, r`$v_2=v_1/2$.`, [r`Mesma tração e $\mu$ quatro vezes maior: $v_2=\frac{v_1}{2}$.`, r`$\frac{A_r}{A_i}=\frac{v_1/2-v_1}{v_1/2+v_1}=\frac{-v_1/2}{3v_1/2}=-\frac13$.`], r`$-1/3$ (refletido invertido)`, {
        takeaway: r`Sinal negativo = refletido invertido.`,
      }),
      exm(r`Amplitude transmitida no caso anterior: $\frac{A_t}{A_i}=\frac{2v_2}{v_1+v_2}$.`, r`$v_2=v_1/2$.`, [r`$\frac{A_t}{A_i}=\frac{2\cdot v_1/2}{v_1+v_1/2}=\frac{v_1}{1{,}5v_1}=\frac23$.`], r`$2/3$`, {
        takeaway: r`O transmitido nunca inverte.`,
      }),
      exm(r`Verifique a conservação de energia nessa junção ($P\propto\mu vA^2$, e $\mu v=\frac Tv$).`, r`$P\propto\frac{A^2}{v}$.`, [r`Com tração igual, $\mu v=\frac Tv$, então $P\propto\frac{A^2}{v}$.`, r`Incidente: $\frac1{v_1}$. Refletida: $\frac{1/9}{v_1}$. Transmitida: $\frac{4/9}{v_1/2}=\frac{8/9}{v_1}$.`, r`$\frac19+\frac89=1$.`], r`A energia se conserva`, {
        takeaway: r`Potência incidente = refletida + transmitida.`,
      }),
    ],
    [
      exm(r`Deduza $v=\sqrt{T/\mu}$ analisando um pulso no referencial que anda com ele.`, r`Trecho curvo de raio $R$ com centrípeta.`, [r`No referencial do pulso, a corda passa pelo topo do pulso com velocidade $v$, fazendo uma curva de raio $R$.`, r`Um pedaço $\Delta l$ no topo sente das duas trações uma força para o centro $2T\frac{\Delta l}{2R}=\frac{T\Delta l}R$.`, r`Isso é a centrípeta: $\frac{T\Delta l}{R}=\mu\Delta l\frac{v^2}{R}\Rightarrow v^2=\frac T\mu$.`], r`$v^2=T/\mu$`, {
        takeaway: r`Trocar de referencial transforma a onda num problema de movimento circular.`,
      }),
      exm(r`Energia de um pulso não muda ao andar. Por que a amplitude de uma onda circular na água cai com a distância?`, r`Energia espalhada num círculo.`, [r`A potência total fica constante, mas se espalha num círculo de perímetro $2\pi r$, cada vez maior.`, r`Potência por comprimento $\propto A^2\propto\frac1r$.`], r`$A\propto1/\sqrt r$`, {
        takeaway: r`Energia espalhada ⟹ amplitude cai (esfera: $1/r$; círculo: $1/\sqrt r$).`,
      }),
      exm(r`Corda com $\mu$ variando lentamente: como muda a amplitude de uma onda que vai para a região mais densa (mesma tração)?`, r`Potência $\propto\sqrt{\mu}A^2$ constante.`, [r`Sem reflexão (variação lenta), a potência se conserva: $\mu vA^2$ constante.`, r`$\mu v=\mu\sqrt{T/\mu}=\sqrt{T\mu}$, então $A^2\sqrt\mu$ é constante.`], r`$A\propto\mu^{-1/4}$: diminui`, {
        takeaway: r`Potência conservada amarra amplitude e meio.`,
      }),
      exm(r`Dois pulsos iguais e opostos se cruzam numa corda. No instante em que se sobrepõem, a corda fica reta. Onde está a energia?`, r`Cinética.`, [r`Reta: sem deformação, então sem energia potencial elástica.`, r`Mas os pontos estão em movimento (um pulso subindo, outro descendo): toda a energia está como cinética naquele instante.`], r`Toda em energia cinética`, {
        takeaway: r`Corda reta não quer dizer corda parada.`,
      }),
      exm(r`Uma corda de guitarra afinada a $330$ Hz com $\mu$ e $L$ fixos. Quanto aumentar a tração para subir um semitom ($\times1{,}0595$)?`, r`$f\propto\sqrt T$.`, [r`$f\propto v\propto\sqrt T$, então $T\propto f^2$.`, r`$1{,}0595^2=1{,}1225$: cerca de $12{,}2\%$ a mais.`], r`$\approx12{,}2\%$`, {
        takeaway: r`Afinar: frequência vai com a raiz da tração.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f2Interferencia: Lesson = {
  slug: "interferencia-de-ondas-transversais",
  title: "Interferência de Ondas Transversais",
  summary: "Princípio da superposição, interferência construtiva e destrutiva, ondas estacionárias e modos normais de uma corda.",
  goals: [
    "Aplicar o princípio da superposição",
    "Calcular a amplitude da soma de duas ondas",
    "Achar os modos normais de uma corda presa nas pontas",
  ],
  sections: [
    {
      id: "superposicao",
      title: "Superposição",
      blocks: [
        {
          type: "text",
          text: r`Quando duas ondas passam pelo mesmo lugar, os deslocamentos simplesmente **se somam**, e depois cada uma segue o seu caminho como se nada tivesse acontecido. Ondas não "batem" uma na outra como bolas.`,
        },
        {
          type: "formula",
          title: "Soma de duas ondas iguais defasadas",
          text: r`$$y=2A\cos\frac\phi2\,\sin\left(kx-\omega t+\frac\phi2\right)$$ $\phi=0$: construtiva ($2A$). $\phi=\pi$: destrutiva ($0$).`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** na interferência destrutiva a energia some? Não. Ela é redistribuída: onde uma região tem destrutiva, outra tem construtiva, e no total a energia se conserva.`,
        },
      ],
    },
    {
      id: "estacionarias",
      title: "Ondas estacionárias e modos normais",
      blocks: [
        {
          type: "text",
          text: r`Numa corda presa nas duas pontas, a onda vai, reflete, volta e se soma com ela mesma. Em certas frequências, o resultado não anda: fica "parado" vibrando no lugar. É uma **onda estacionária**.`,
        },
        {
          type: "formula",
          title: "Onda estacionária",
          text: r`$$y=2A\sin kx\cos\omega t$$ Nós onde $\sin kx=0$, separados por $\lambda/2$; ventres no meio.`,
        },
        {
          type: "formula",
          title: "Modos normais de uma corda fixa nas duas pontas",
          text: r`$$\lambda_n=\frac{2L}{n},\qquad f_n=n\frac{v}{2L}=\frac{n}{2L}\sqrt{\frac T\mu},\quad n=1,2,3\ldots$$ $f_1$ é a fundamental; as outras são harmônicos.`,
        },
        {
          type: "list",
          items: [
            r`**Regra visual:** as pontas fixas são nós, e cabem $n$ "barrigas" (ventres) de tamanho $\frac\lambda2$ na corda: $L=n\frac\lambda2$.`,
            r`**Número de ventres = $n$**; número de nós = $n+1$ (contando as pontas).`,
            r`**Harmônicos sucessivos** diferem sempre de $f_1$: a diferença entre dois vizinhos dá a fundamental.`,
          ],
        },
        {
          type: "example",
          statement: r`Corda de violão de $0{,}65$ m, $\mu=0{,}5$ g/m, sob $80$ N. Frequência fundamental?`,
          steps: [r`$v=\sqrt{\frac{80}{5\times10^{-4}}}=400$ m/s.`, r`$f_1=\frac{400}{1{,}3}$.`],
          answer: r`$\approx308$ Hz`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Duas ondas de $3$ mm em fase se somam. Amplitude?`, r`Construtiva.`, [r`Em fase, crista coincide com crista: as amplitudes somam, $3+3=6$ mm.`], r`$6$ mm`, {
        takeaway: r`Em fase: amplitudes somam.`,
      }),
      exm(r`E em oposição de fase?`, r`Destrutiva.`, [r`Crista coincide com vale: $3-3=0$.`], r`Zero`, {
        takeaway: r`Oposição de fase, amplitudes iguais: cancelam.`,
      }),
      exm(r`Distância entre dois nós consecutivos de uma onda estacionária com $\lambda=0{,}8$ m.`, r`$\lambda/2$.`, [r`Nós consecutivos estão a meio comprimento de onda: $\frac{0{,}8}{2}=0{,}4$ m.`], r`$0{,}4$ m`, {
        pitfalls: [r`Responder $\lambda$.`],
        takeaway: r`Nó a nó: $\lambda/2$. Nó a ventre: $\lambda/4$.`,
      }),
      exm(r`Corda de $1$ m com $v=200$ m/s. Fundamental?`, r`$v/2L$.`, [r`Fundamental: um só ventre, $\lambda=2L=2$ m.`, r`$f_1=\frac{v}{2L}=\frac{200}{2}=100$ Hz.`], r`$100$ Hz`, {
        takeaway: r`Corda fixa: $f_1=v/2L$.`,
      }),
      exm(r`Terceiro harmônico da corda anterior.`, r`$3f_1$.`, [r`$f_3=3f_1=300$ Hz.`], r`$300$ Hz`, {
        takeaway: r`Corda fixa nas duas pontas: todos os múltiplos inteiros de $f_1$.`,
      }),
    ],
    [
      exm(r`Amplitude da soma de duas ondas de $A$ defasadas de $\pi/2$.`, r`$2A\cos\frac\pi4$.`, [r`$2A\cos\frac{\phi}{2}=2A\cos\frac\pi4=2A\cdot\frac{\sqrt2}2=\sqrt2A$.`], r`$\sqrt2A$`, {
        takeaway: r`Defasagem intermediária: amplitude entre $0$ e $2A$.`,
      }),
      exm(r`Quantos nós (incluindo as pontas) no 4º harmônico de uma corda fixa?`, r`$n+1$.`, [r`O 4º harmônico tem $4$ ventres, separados por nós; com as duas pontas, são $4+1=5$ nós.`], r`$5$`, {
        takeaway: r`Desenhe: $n$ ventres, $n+1$ nós.`,
      }),
      exm(r`Corda com $f_1=110$ Hz: para dobrar a frequência, quanto mudar a tração?`, r`$f\propto\sqrt T$.`, [r`$f\propto\sqrt T$: para $f\times2$, $T\times4$.`], r`Quadruplicar`, {
        takeaway: r`$T\propto f^2$.`,
      }),
      exm(r`Corda de $0{,}5$ m vibra em $f=600$ Hz com $3$ ventres. Velocidade da onda?`, r`$n=3$: $\lambda=\frac{2L}{3}$.`, [r`$3$ ventres: $L=3\cdot\frac\lambda2\Rightarrow\lambda=\frac{2\cdot0{,}5}{3}=\frac13$ m.`, r`$v=\lambda f=600\cdot\frac13=200$ m/s.`], r`$200$ m/s`, {
        takeaway: r`Conte os ventres para achar $n$ e $\lambda$.`,
      }),
      exm(r`Harmônicos sucessivos de uma corda: $420$ Hz e $490$ Hz. Fundamental?`, r`Diferença.`, [r`$f_n=nf_1$ e $f_{n+1}=(n+1)f_1$: a diferença é $f_1$.`, r`$490-420=70$ Hz (são o $6$º e o $7$º).`], r`$70$ Hz`, {
        takeaway: r`Dois harmônicos vizinhos: a diferença é a fundamental.`,
      }),
    ],
    [
      exm(r`Corda de $L=1{,}2$ m com $\mu=2$ g/m. Tração para fundamental de $200$ Hz?`, r`$T=\mu(2Lf)^2$.`, [r`Velocidade necessária: $v=2Lf=2\cdot1{,}2\cdot200=480$ m/s.`, r`$T=\mu v^2=0{,}002\cdot480^2\approx461$ N.`], r`$\approx461$ N`, {
        takeaway: r`Ache $v$ pela frequência e depois a tração por $T=\mu v^2$.`,
      }),
      exm(r`Mostre que $A\sin(kx-\omega t)+A\sin(kx+\omega t)=2A\sin kx\cos\omega t$.`, r`Soma de senos.`, [r`Use $\sin a+\sin b=2\sin\frac{a+b}2\cos\frac{a-b}2$.`, r`$\frac{a+b}2=kx$ e $\frac{a-b}2=-\omega t$; como o cosseno é par, sai $2A\sin kx\cos\omega t$.`], r`Identidade verificada`, {
        takeaway: r`Duas ondas iguais em sentidos opostos = onda estacionária.`,
      }),
      exm(r`Corda vibrando no 2º harmônico: onde tocar levemente para eliminar o fundamental e manter o 2º?`, r`Nó do 2º harmônico.`, [r`Tocar força um nó naquele ponto. Modos que têm nó ali sobrevivem; os que têm ventre morrem.`, r`O meio é nó do 2º e ventre do 1º.`], r`No ponto médio`, {
        takeaway: r`É o "harmônico" que violonistas fazem tocando de leve na casa 12.`,
      }),
      exm(r`Corda presa numa ponta e livre na outra (anel sem atrito). Frequências permitidas?`, r`Nó numa ponta, ventre na outra.`, [r`Nó na ponta presa, ventre na ponta livre: cabe um número **ímpar** de quartos de onda.`, r`$L=(2n-1)\frac\lambda4\Rightarrow f=(2n-1)\frac{v}{4L}$.`], r`$f=(2n-1)\frac{v}{4L}$ (só ímpares)`, {
        takeaway: r`Nó + ventre: só harmônicos ímpares (como o tubo fechado).`,
      }),
      exm(r`Duas cordas iguais com trações $100$ e $104$ N, fundamental $200$ Hz na primeira. Batimento?`, r`$f\propto\sqrt T$.`, [r`$f_2=200\sqrt{\frac{104}{100}}=200\sqrt{1{,}04}\approx203{,}96$ Hz.`, r`Batimento: $|f_2-f_1|\approx4$ Hz.`], r`$\approx4$ Hz`, {
        takeaway: r`Pequena diferença de tração já gera batimento audível.`,
      }),
    ],
    [
      exm(r`Energia de uma corda vibrando no modo $n$ com amplitude $A$.`, r`Ventre: energia cinética máxima.`, [r`No instante em que a corda passa reta, toda a energia é cinética. Cada ponto tem velocidade $A\omega_n\sin kx$.`, r`$E=\int_0^L\frac12\mu(A\omega_n\sin kx)^2dx$; a média de $\sin^2kx$ é $\frac12$: $E=\frac14\mu L\omega_n^2A^2$.`], r`$E=\frac14\mu L\omega_n^2A^2$`, {
        takeaway: r`Some a energia cinética de cada pedaço no instante em que a corda está reta.`,
      }),
      exm(r`Corda tocada (dedilhada) no meio: quais harmônicos aparecem?`, r`O ponto médio não pode ser nó.`, [r`Puxando pelo meio, o meio se mexe muito: não pode ser nó.`, r`Os harmônicos pares têm nó no meio, então não são excitados.`], r`Só os ímpares`, {
        takeaway: r`Onde você toca a corda não pode ser nó dos modos que aparecem.`,
      }),
      exm(r`Por que a mesma nota no violão e no piano soa diferente?`, r`Timbre.`, [r`A "nota" é a fundamental, que é a mesma.`, r`Mas cada instrumento mistura os harmônicos em proporções diferentes, e o ouvido percebe isso como timbre.`], r`Proporções diferentes dos harmônicos (timbre)`, {
        takeaway: r`Altura = fundamental; timbre = mistura de harmônicos.`,
      }),
      exm(r`Uma corda de massa $m$ e comprimento $L$ é tensionada por um bloco $M$ pendurado; vibra com $n$ ventres. Que massa faz vibrar com $n+1$ ventres na mesma frequência?`, r`$f=\frac n{2L}\sqrt{\frac{Mg}{\mu}}$ fixo.`, [r`A tração é o peso do bloco: $f=\frac n{2L}\sqrt{\frac{Mg}{\mu}}$.`, r`Com $f$, $L$ e $\mu$ fixos: $n\sqrt M$ constante, ou seja $n^2M$ constante.`, r`$M'(n+1)^2=Mn^2$.`], r`$M'=M\frac{n^2}{(n+1)^2}$`, {
        takeaway: r`Mais ventres na mesma frequência exige menos tração.`,
      }),
      exm(r`Soma de duas ondas de mesma frequência e amplitudes $A_1$, $A_2$ defasadas de $\phi$. Amplitude?`, r`Fasores.`, [r`Represente cada onda por uma seta de comprimento $A_1$ e $A_2$, com ângulo $\phi$ entre elas.`, r`A soma é a diagonal do paralelogramo: lei dos cossenos.`], r`$\sqrt{A_1^2+A_2^2+2A_1A_2\cos\phi}$`, {
        takeaway: r`Fasores: soma de ondas = soma de vetores.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f2OndasSonoras: Lesson = {
  slug: "ondas-sonoras",
  title: "Ondas Sonoras",
  summary: "Velocidade do som, ondas de pressão, intensidade, nível sonoro em decibéis e interferência sonora.",
  goals: [
    "Calcular a velocidade do som em gases, líquidos e sólidos",
    "Relacionar intensidade, amplitude de pressão e distância",
    "Usar a escala em decibéis",
  ],
  sections: [
    {
      id: "som",
      title: "O som e sua velocidade",
      blocks: [
        {
          type: "text",
          text: r`O som é uma onda **longitudinal** de pressão: o alto-falante empurra o ar, cria uma região mais comprimida, que empurra a vizinha, e assim por diante. O ouvido sente essas pequenas variações de pressão.`,
        },
        {
          type: "formula",
          title: "Velocidade do som",
          text: r`$$v=\sqrt{\frac B\rho},\qquad v_{\text{gás}}=\sqrt{\frac{\gamma RT}{M}}$$ No ar a $20$ °C: $343$ m/s; água: $\sim1480$ m/s; aço: $\sim5000$ m/s.`,
        },
        {
          type: "text",
          text: r`Mesma lógica da corda: $B$ (módulo de compressibilidade, a "dureza" do meio) faz o papel da tração, e $\rho$ o da massa. Sólidos e líquidos são muito mais duros que o ar, por isso o som anda mais rápido neles. Num gás, $v$ cresce com $\sqrt T$ (temperatura absoluta).`,
        },
      ],
    },
    {
      id: "intensidade",
      title: "Intensidade e decibéis",
      blocks: [
        {
          type: "formula",
          title: "Intensidade e decibéis",
          text: r`$$I=\frac{P}{4\pi r^2},\qquad I=\frac{p_{max}^2}{2\rho v},\qquad \beta=10\log\frac{I}{I_0},\ I_0=10^{-12}\ \text{W/m}^2$$ Cada $\times10$ na intensidade soma $10$ dB; dobrar soma $3$ dB.`,
        },
        {
          type: "list",
          items: [
            r`**Fonte pontual:** a potência se espalha numa esfera, $I\propto\frac1{r^2}$. Dobrou a distância: $\frac14$ da intensidade, $-6$ dB.`,
            r`**Decibéis são logaritmo:** o ouvido percebe razões, não diferenças. $10$ dB a mais = $10$ vezes a intensidade; $20$ dB = $100$ vezes.`,
            r`**Somar fontes:** some as **intensidades**, depois converta para dB.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** duas fontes de $60$ dB juntas dão $120$ dB? Não! Dão $63$ dB. Decibéis não se somam; intensidades sim ($2I$ ⟹ $+10\log2=+3$ dB).`,
        },
        {
          type: "example",
          statement: r`Fonte de $1$ W emitindo igualmente em todas as direções. Intensidade e nível a $10$ m?`,
          steps: [r`$I=\frac{1}{4\pi\cdot100}=7{,}96\times10^{-4}$ W/m².`, r`$\beta=10\log(7{,}96\times10^8)$.`],
          answer: r`$\approx89$ dB`,
        },
      ],
    },
    {
      id: "interferencia",
      title: "Interferência de duas fontes",
      blocks: [
        {
          type: "text",
          text: r`Audição humana: de $20$ Hz a $20$ kHz. Abaixo, infrassom; acima, ultrassom. Duas fontes em fase: o que importa é a **diferença de caminho** $\Delta r$ até o ouvinte.`,
        },
        {
          type: "formula",
          title: "Condições",
          text: r`$$\text{construtiva: }\Delta r=n\lambda,\qquad \text{destrutiva: }\Delta r=\left(n+\tfrac12\right)\lambda$$`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Intensidade de $10^{-6}$ W/m². Nível sonoro?`, r`$10\log\frac{I}{I_0}$.`, [r`$\frac{I}{I_0}=\frac{10^{-6}}{10^{-12}}=10^6$.`, r`$\beta=10\log10^6=10\cdot6=60$ dB.`], r`$60$ dB`, {
        takeaway: r`Potência de $10$ da razão × $10$ = dB.`,
      }),
      exm(r`Nível de $90$ dB: intensidade?`, r`$I_0\cdot10^9$.`, [r`$90=10\log\frac I{I_0}\Rightarrow\frac I{I_0}=10^9$.`, r`$I=10^{-12}\cdot10^9=10^{-3}$ W/m².`], r`$10^{-3}$ W/m²`, {
        takeaway: r`De dB para intensidade: $I=I_0\cdot10^{\beta/10}$.`,
      }),
      exm(r`Distância dobra (fonte pontual): intensidade?`, r`$1/r^2$.`, [r`A mesma potência se espalha numa esfera de área $4\pi r^2$: dobrou $r$, área $\times4$.`, r`$I$ cai para $\frac14$.`], r`Cai para $1/4$`, {
        takeaway: r`Fonte pontual: $I\propto1/r^2$.`,
      }),
      exm(r`Duas fontes iguais em vez de uma: quantos dB a mais?`, r`$10\log2$.`, [r`A intensidade dobra: $\Delta\beta=10\log2\approx3$ dB.`], r`$3$ dB`, {
        pitfalls: [r`Dobrar o valor em dB.`],
        takeaway: r`Dobrar a intensidade: $+3$ dB.`,
      }),
      exm(r`Faixa audível humana.`, r`Hz.`, [r`De $20$ Hz (graves) a $20$ kHz (agudos); diminui com a idade no lado agudo.`], r`De $20$ Hz a $20$ kHz`, {
        takeaway: r`Infrassom abaixo de $20$ Hz; ultrassom acima de $20$ kHz.`,
      }),
    ],
    [
      exm(r`Velocidade do som na água ($B=2{,}2\times10^9$ Pa).`, r`$\sqrt{B/\rho}$.`, [r`Com $\rho=1000$ kg/m³: $\frac B\rho=2{,}2\times10^6$.`, r`$v=\sqrt{2{,}2\times10^6}\approx1483$ m/s.`], r`$\approx1483$ m/s`, {
        takeaway: r`$v=\sqrt{B/\rho}$ vale para qualquer fluido.`,
      }),
      exm(r`Velocidade do som no ar a $0$ °C e a $30$ °C ($v\propto\sqrt T$, $331$ m/s a $0$ °C).`, r`$331\sqrt{303/273}$.`, [r`Use temperatura em kelvin: $273$ K e $303$ K.`, r`$v=331\sqrt{\frac{303}{273}}=331\cdot1{,}0535\approx349$ m/s.`], r`$331$ e $\approx349$ m/s`, {
        pitfalls: [r`Usar $\sqrt{30/0}$ em °C.`],
        takeaway: r`Proporções com temperatura: sempre em kelvin.`,
      }),
      exm(r`Som de $80$ dB passa para $60$ dB. Razão das intensidades?`, r`$20$ dB.`, [r`Caiu $20$ dB: $\frac{I_1}{I_2}=10^{20/10}=10^2$.`], r`Cai $100$ vezes`, {
        takeaway: r`$\Delta\beta$ em dB ⟹ razão $10^{\Delta\beta/10}$.`,
      }),
      exm(r`Duas caixas de som em fase a $3{,}0$ m e $3{,}5$ m de um ouvinte; $\lambda=1$ m. Interferência?`, r`$\Delta r=0{,}5$ m $=\lambda/2$.`, [r`$\Delta r=3{,}5-3{,}0=0{,}5$ m $=\frac\lambda2$.`, r`Meio comprimento de onda: uma chega em crista quando a outra chega em vale.`], r`Destrutiva`, {
        takeaway: r`Diferença de caminho em múltiplos de $\lambda/2$ decide.`,
      }),
      exm(r`A $20$ m de uma fonte o nível é $70$ dB. E a $200$ m?`, r`$r\times10$: $I/100$.`, [r`Distância $\times10$ ⟹ intensidade $\div100$ ⟹ $-20$ dB.`, r`$70-20=50$ dB.`], r`$50$ dB`, {
        takeaway: r`Fonte pontual: $-20$ dB a cada $\times10$ na distância.`,
      }),
    ],
    [
      exm(r`Amplitude de pressão de um som de $1$ W/m² no ar ($\rho=1{,}2$, $v=343$).`, r`$p=\sqrt{2\rho vI}$.`, [r`De $I=\frac{p_{max}^2}{2\rho v}$: $p_{max}=\sqrt{2\rho vI}$.`, r`$\sqrt{2\cdot1{,}2\cdot343\cdot1}=\sqrt{823}\approx28{,}7$ Pa.`], r`$\approx28{,}7$ Pa`, {
        takeaway: r`Mesmo um som fortíssimo varia a pressão em menos de $0{,}03\%$ da atmosférica.`,
      }),
      exm(r`Amplitude de deslocamento para $I=10^{-6}$ W/m² a $1$ kHz no ar.`, r`$I=\frac12\rho v\omega^2s^2$.`, [r`$\omega=2\pi\cdot1000\approx6283$ rad/s.`, r`$s^2=\frac{2I}{\rho v\omega^2}=\frac{2\cdot10^{-6}}{1{,}2\cdot343\cdot(6283)^2}=1{,}2\times10^{-16}$ m².`], r`$s\approx1{,}1\times10^{-8}$ m`, {
        takeaway: r`O ouvido detecta deslocamentos menores que o tamanho de uma molécula grande.`,
      }),
      exm(r`Quantas pessoas falando a $60$ dB cada fazem $80$ dB?`, r`$+20$ dB = $\times100$.`, [r`$80-60=20$ dB a mais ⟹ intensidade $\times100$.`, r`Cada pessoa contribui com a mesma intensidade: $100$ pessoas.`], r`$100$`, {
        takeaway: r`Some intensidades, não dB.`,
      }),
      exm(r`Sonar: eco volta em $2$ s ($v=1500$ m/s). Profundidade?`, r`Ida e volta.`, [r`Em $2$ s o som desce e sobe: distância total $1500\cdot2=3000$ m.`, r`Profundidade: metade, $1500$ m.`], r`$1500$ m`, {
        pitfalls: [r`Esquecer de dividir por $2$.`],
        takeaway: r`Eco: o tempo é de ida **e** volta.`,
      }),
      exm(r`Velocidade do som em hélio ($\gamma=5/3$, $M=0{,}004$) a $300$ K.`, r`$\sqrt{\gamma RT/M}$.`, [r`$v=\sqrt{\frac{1{,}667\cdot8{,}31\cdot300}{0{,}004}}\approx1019$ m/s.`, r`O hélio é muito leve ($M$ pequeno), então o som anda quase $3$ vezes mais rápido que no ar.`], r`$\approx1019$ m/s (por isso a voz fica fina)`, {
        takeaway: r`Gás mais leve, som mais rápido.`,
      }),
    ],
    [
      exm(r`Duas fontes em fase separadas por $d$, ouvinte longe a um ângulo $\theta$. Condição para máximo?`, r`$\Delta r=d\sin\theta$.`, [r`Longe das fontes, os dois raios são quase paralelos, e a diferença de caminho é $d\sin\theta$.`, r`Máximo: $\Delta r=n\lambda$.`], r`$d\sin\theta=n\lambda$`, {
        takeaway: r`É a mesma condição da fenda dupla na óptica.`,
      }),
      exm(r`Fone com cancelamento de ruído: qual o princípio?`, r`Interferência.`, [r`Um microfone capta o ruído; o fone emite uma onda igual, mas invertida.`, r`As duas se somam no ouvido com interferência destrutiva.`], r`Interferência destrutiva com uma onda em oposição de fase`, {
        takeaway: r`Anti-ruído = mesma onda com fase oposta.`,
      }),
      exm(r`Por que o som de um trovão distante é grave?`, r`Absorção depende da frequência.`, [r`O ar absorve mais as frequências altas ao longo do caminho.`, r`Longe, sobra principalmente a parte grave do trovão.`], r`O ar absorve mais os agudos`, {
        takeaway: r`Agudos se perdem com a distância; graves vão longe.`,
      }),
      exm(r`Nível de $120$ dB (limiar da dor): intensidade e amplitude de pressão no ar.`, r`$I=1$ W/m².`, [r`$I=10^{-12}\cdot10^{12}=1$ W/m².`, r`$p=\sqrt{2\rho vI}=\sqrt{2\cdot1{,}2\cdot343\cdot1}\approx29$ Pa.`], r`$1$ W/m² e $\approx29$ Pa`, {
        takeaway: r`$120$ dB ⟺ $1$ W/m².`,
      }),
      exm(r`Uma fonte linear (estrada) espalha o som em cilindros. Como cai o nível com a distância?`, r`$I\propto1/r$.`, [r`A potência por metro de estrada se espalha num cilindro de área $2\pi r$ por metro: $I\propto\frac1r$.`, r`Dobrar $r$ divide $I$ por $2$: $-3$ dB.`], r`$-3$ dB a cada vez que a distância dobra (contra $-6$ dB para fonte pontual)`, {
        takeaway: r`Geometria do espalhamento define como $I$ cai.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f2TubosBatimentos: Lesson = {
  slug: "tubos-sonoros-e-batimentos",
  title: "Tubos Sonoros e Batimentos",
  summary: "Ondas estacionárias em tubos abertos e fechados, ressonância e batimentos.",
  goals: [
    "Calcular as frequências de tubos abertos e fechados",
    "Medir a velocidade do som por ressonância",
    "Calcular a frequência de batimento",
  ],
  sections: [
    {
      id: "tubos",
      title: "Tubos sonoros",
      blocks: [
        {
          type: "text",
          text: r`Uma flauta é uma "corda de ar": o som vai e volta dentro do tubo e forma ondas estacionárias. A diferença é nas pontas. Numa ponta **aberta**, o ar se mexe livremente: **ventre** de deslocamento. Numa ponta **fechada**, o ar não pode passar: **nó** de deslocamento.`,
        },
        {
          type: "formula",
          title: "Tubos sonoros",
          text: r`$$\text{aberto nas duas pontas: } f_n=n\frac{v}{2L},\ n=1,2,3\ldots\qquad \text{fechado numa ponta: } f_n=n\frac{v}{4L},\ n=1,3,5\ldots$$ Na ponta aberta há ventre de deslocamento (nó de pressão); na fechada, nó de deslocamento.`,
        },
        {
          type: "list",
          items: [
            r`**Aberto–aberto:** ventre nas duas pontas, como a corda (mas com ventres em vez de nós): todos os harmônicos, $L=n\frac\lambda2$.`,
            r`**Fechado numa ponta:** nó numa ponta, ventre na outra: cabem quartos de onda ímpares, $L=n\frac\lambda4$ com $n$ ímpar.`,
            r`**Consequência:** um tubo fechado tem fundamental com **metade** da frequência de um aberto do mesmo tamanho (uma oitava abaixo).`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** no tubo fechado, o "$n$" pula de $2$ em $2$ ($1, 3, 5$). Então a diferença entre ressonâncias vizinhas é $2f_1$, não $f_1$. É assim que se descobre se um tubo é aberto ou fechado.`,
        },
        {
          type: "example",
          statement: r`Tubo fechado de $0{,}5$ m ($v=340$ m/s). Três primeiras frequências?`,
          steps: [r`$f_1=\frac{340}{2}=170$ Hz.`, r`Só ímpares: $510$ e $850$ Hz.`],
          answer: r`$170$, $510$ e $850$ Hz`,
        },
      ],
    },
    {
      id: "batimentos",
      title: "Batimentos",
      blocks: [
        {
          type: "text",
          text: r`Duas notas quase iguais tocadas juntas ficam ora em fase (som forte), ora em oposição (som fraco). O resultado é um volume que pulsa: "uó-uó-uó".`,
        },
        {
          type: "formula",
          title: "Batimento",
          text: r`$$f_{bat}=|f_1-f_2|$$ Duas notas próximas produzem um som com volume que sobe e desce nessa frequência. É assim que se afinam instrumentos.`,
        },
        {
          type: "text",
          text: r`**Afinando:** se o batimento diminui quando você aperta a corda, a nota estava abaixo; se aumenta, estava acima.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Tubo aberto de $1$ m ($v=340$). Fundamental?`, r`$v/2L$.`, [r`Aberto: ventre nas duas pontas, cabe meio $\lambda$: $\lambda=2L=2$ m.`, r`$f_1=\frac{340}{2}=170$ Hz.`], r`$170$ Hz`, {
        takeaway: r`Aberto: $f_1=v/2L$.`,
      }),
      exm(r`Tubo fechado de $1$ m. Fundamental?`, r`$v/4L$.`, [r`Fechado: nó numa ponta e ventre na outra, cabe um quarto de $\lambda$: $\lambda=4L=4$ m.`, r`$f_1=\frac{340}{4}=85$ Hz.`], r`$85$ Hz`, {
        takeaway: r`Fechado: $f_1=v/4L$, uma oitava abaixo do aberto.`,
      }),
      exm(r`Diapasões de $440$ e $444$ Hz. Batimento?`, r`Diferença.`, [r`$f_{bat}=|444-440|=4$ Hz: o volume pulsa $4$ vezes por segundo.`], r`$4$ Hz`, {
        takeaway: r`Batimento = diferença das frequências.`,
      }),
      exm(r`Quais harmônicos existem num tubo fechado numa ponta?`, r`Ímpares.`, [r`Só cabem quartos de onda ímpares entre um nó e um ventre: $n=1,3,5\ldots$`], r`Só os ímpares`, {
        takeaway: r`Tubo fechado: só ímpares.`,
      }),
      exm(r`Na ponta aberta de um tubo, há nó ou ventre de deslocamento?`, r`O ar se move livre.`, [r`Na ponta aberta nada impede o ar de se mexer: deslocamento máximo, ventre.`, r`(Já a pressão fica presa à atmosférica: nó de pressão.)`], r`Ventre de deslocamento`, {
        takeaway: r`Aberta: ventre de deslocamento = nó de pressão.`,
      }),
    ],
    [
      exm(r`Comprimento de um tubo aberto com fundamental de $262$ Hz ($v=343$).`, r`$L=v/2f$.`, [r`De $f_1=\frac{v}{2L}$: $L=\frac{v}{2f_1}=\frac{343}{524}\approx0{,}65$ m.`], r`$\approx0{,}65$ m`, {
        takeaway: r`Isole $L$ na fórmula do tubo.`,
      }),
      exm(r`Tubo fechado com fundamental $200$ Hz: próximas duas frequências.`, r`$3f_1$, $5f_1$.`, [r`Só ímpares: $3\cdot200=600$ Hz e $5\cdot200=1000$ Hz.`], r`$600$ e $1000$ Hz`, {
        pitfalls: [r`Responder $400$ e $600$ Hz, como num tubo aberto.`],
        takeaway: r`Tubo fechado pula o $2f_1$.`,
      }),
      exm(r`Violino desafinado bate $3$ vezes por segundo com um diapasão de $440$ Hz; apertando a corda, o batimento some. Frequência inicial?`, r`Apertar sobe a frequência.`, [r`Batimento de $3$ Hz: a corda está em $437$ ou $443$ Hz.`, r`Apertar sobe a frequência e o batimento sumiu: ela subiu até $440$. Logo estava abaixo.`], r`$437$ Hz`, {
        takeaway: r`O batimento diz a diferença; a reação ao ajuste diz o sinal.`,
      }),
      exm(r`Ressonâncias sucessivas de um tubo: $350$ e $450$ Hz. Aberto ou fechado? Fundamental?`, r`Diferença $=100$.`, [r`Se fosse aberto, $f_1=100$ e todas seriam múltiplos de $100$: $350$ não é.`, r`Fechado: vizinhas diferem de $2f_1=100$, então $f_1=50$; confere: $350=7\cdot50$, $450=9\cdot50$.`], r`Fechado, com fundamental $50$ Hz`, {
        takeaway: r`Teste: as ressonâncias são múltiplos inteiros ou só ímpares da diferença/2?`,
      }),
      exm(r`Tubo de ressonância com diapasão de $512$ Hz: ressonâncias com a coluna de ar de $16{,}5$ cm e $50{,}0$ cm. Velocidade do som?`, r`Diferença $=\lambda/2$.`, [r`Entre duas ressonâncias vizinhas a coluna cresce meio comprimento de onda: $\frac\lambda2=50{,}0-16{,}5=33{,}5$ cm.`, r`$\lambda=0{,}67$ m; $v=\lambda f=0{,}67\cdot512\approx343$ m/s.`], r`$\approx343$ m/s`, {
        takeaway: r`Usar a diferença elimina o erro da correção de extremidade.`,
      }),
    ],
    [
      exm(r`Mostre que a soma de $\cos2\pi f_1t$ e $\cos2\pi f_2t$ tem envoltória com frequência $|f_1-f_2|$.`, r`Soma de cossenos.`, [r`$\cos a+\cos b=2\cos\frac{a-b}2\cos\frac{a+b}2$: dá $2\cos\left(2\pi\frac{f_1-f_2}2t\right)\cos\left(2\pi\frac{f_1+f_2}2t\right)$.`, r`O segundo fator é a nota média; o primeiro é uma envoltória lenta.`, r`A intensidade depende do quadrado da envoltória, que repete com $|f_1-f_2|$.`], r`Batimento em $|f_1-f_2|$`, {
        takeaway: r`O volume pulsa com a diferença, não com a metade dela.`,
      }),
      exm(r`Uma flauta (tubo aberto) toca $440$ Hz a $20$ °C. A $30$ °C, que nota toca?`, r`$f\propto v\propto\sqrt T$.`, [r`O tubo não muda; a velocidade do som sim: $f\propto v\propto\sqrt T$.`, r`$f=440\sqrt{\frac{303}{293}}\approx447$ Hz.`], r`$\approx447$ Hz`, {
        takeaway: r`Sopro desafina para cima no calor.`,
      }),
      exm(r`O canal auditivo ($2{,}5$ cm, fechado pelo tímpano) ressoa em que frequência? ($v=343$)`, r`Tubo fechado.`, [r`Aberto na orelha e fechado no tímpano: tubo fechado, $f_1=\frac{v}{4L}$.`, r`$f_1=\frac{343}{4\cdot0{,}025}=\frac{343}{0{,}1}\approx3400$ Hz.`], r`$\approx3400$ Hz (região de maior sensibilidade)`, {
        takeaway: r`Reconheça o tipo de tubo pelo que está aberto e fechado.`,
      }),
      exm(r`Corda de $0{,}4$ m vibra no fundamental e excita o fundamental de um tubo fechado de $0{,}85$ m ($v=340$). Velocidade da onda na corda?`, r`$f_{tubo}=100$ Hz.`, [r`Tubo: $f=\frac{340}{4\cdot0{,}85}=100$ Hz. A corda vibra na mesma frequência.`, r`Corda: $v_c=2Lf=0{,}8\cdot100=80$ m/s.`], r`$80$ m/s`, {
        takeaway: r`Ressonância entre sistemas: a frequência é a ponte.`,
      }),
      exm(r`Dois tubos abertos de $1{,}00$ e $1{,}02$ m tocam o fundamental ($v=340$). Batimento?`, r`$\frac v{2L}$.`, [r`$f_1=\frac{340}{2{,}00}=170$ Hz; $f_2=\frac{340}{2{,}04}\approx166{,}7$ Hz.`, r`$f_{bat}\approx3{,}3$ Hz.`], r`$\approx3{,}3$ Hz`, {
        takeaway: r`Pequena diferença de comprimento, batimento audível.`,
      }),
    ],
    [
      exm(r`Correção de extremidade: num tubo aberto de raio $r$, o comprimento efetivo é $L+1{,}2r$. Efeito na fundamental de um tubo de $50$ cm e $r=2$ cm?`, r`$L_{ef}=0{,}548$ m.`, [r`O tubo é aberto nas **duas** pontas, e cada uma soma $1{,}2r=0{,}024$ m: $L_{ef}=0{,}50+2\cdot0{,}024=0{,}548$ m.`,r`$f_1=\frac{343}{2\cdot0{,}548}=\frac{343}{1{,}096}\approx313$ Hz, contra $343$ Hz sem correção.`], r`Cai de $343$ para $\approx313$ Hz`, {
        takeaway: r`A onda "vaza" um pouco para fora: o tubo parece mais comprido.`,
      }),
      exm(r`Por que instrumentos de sopro afinam com a temperatura, mas os de corda quase não?`, r`O que define a velocidade da onda em cada um?`, [r`No sopro, a velocidade do som no ar muda com $T$.`, r`Na corda, depende de $T$ e $\mu$, que mudam pouco (a dilatação mexe um pouco na tração).`], r`No sopro, a frequência segue a velocidade do som, que depende da temperatura`, {
        takeaway: r`Pergunte sempre: que onda está estacionária, e do que depende a velocidade dela?`,
      }),
      exm(r`Batimento entre o $3$º harmônico de uma nota e o $2$º de outra é usado para afinar quintas. Para $f_1=200$ Hz e $f_2=301$ Hz, qual o batimento?`, r`$3f_1$ e $2f_2$.`, [r`$3f_1=600$ Hz e $2f_2=602$ Hz são quase iguais.`, r`Batimento: $602-600=2$ Hz.`], r`$2$ Hz`, {
        takeaway: r`Harmônicos que quase coincidem também batem.`,
      }),
      exm(r`Garrafa vazia soprada: tubo fechado de $25$ cm. Com água até a metade, a nota sobe quanto?`, r`$L$ cai pela metade.`, [r`A coluna de ar cai pela metade; $f=\frac v{4L}$ dobra.`, r`Dobrar a frequência é subir uma oitava.`], r`Uma oitava (dobra a frequência)`, {
        takeaway: r`Menos ar na garrafa, nota mais aguda.`,
      }),
      exm(r`Ressonador de Helmholtz (garrafa): $f=\frac{v}{2\pi}\sqrt{\frac{A}{VL}}$. Garrafa de $1$ L com gargalo de $2$ cm² e $5$ cm ($v=343$).`, r`Use SI.`, [r`$A=2\times10^{-4}$ m², $V=10^{-3}$ m³, $L=0{,}05$ m: $\sqrt{\frac{2\times10^{-4}}{10^{-3}\cdot0{,}05}}=\sqrt4=2$ m⁻¹.`, r`$f=\frac{343}{2\pi}\cdot2\approx109$ Hz.`], r`$\approx109$ Hz`, {
        takeaway: r`Converta litros e cm² para SI antes de tudo.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f2Doppler: Lesson = {
  slug: "efeito-doppler",
  title: "Efeito Doppler",
  summary: "Mudança de frequência com o movimento da fonte e do observador, ondas de choque e aplicações.",
  goals: [
    "Aplicar a fórmula do efeito Doppler",
    "Tratar reflexões em alvos móveis",
    "Calcular o ângulo do cone de Mach",
  ],
  sections: [
    {
      id: "doppler",
      title: "Efeito Doppler",
      blocks: [
        {
          type: "text",
          text: r`A ambulância passa e a sirene "cai" de tom. Quando a fonte vem na sua direção, ela persegue as próprias ondas: as frentes chegam **mais juntas** (frequência maior). Quando se afasta, chegam mais espaçadas. Se é você que corre em direção à fonte, você encontra as frentes mais vezes por segundo.`,
        },
        {
          type: "formula",
          title: "Fórmula do Doppler para o som",
          text: r`$$f'=f\,\frac{v\pm v_o}{v\mp v_f}$$ Sinais de cima quando **se aproximam** (frequência sobe); de baixo quando se afastam. $v$ é a velocidade do som no meio.`,
        },
        {
          type: "list",
          items: [
            r`**Observador** ($v_o$) vai no **numerador**; **fonte** ($v_f$) no **denominador**.`,
            r`**Regra dos sinais:** escolha o sinal que faz a frequência **subir** quando há aproximação e **descer** quando há afastamento. Não precisa decorar mais nada.`,
            r`**Eco num alvo móvel:** dois passos. (1) O alvo **ouve** como observador; (2) o alvo **reemite** como fonte.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** a frequência ouvida muda **enquanto** a ambulância se aproxima? Não: com velocidade constante, é um tom fixo mais agudo enquanto ela vem, e outro fixo mais grave depois que passa. Também não depende da distância, só das velocidades.`,
        },
        {
          type: "example",
          statement: r`Ambulância com sirene de $700$ Hz a $20$ m/s ($v=340$). O que ouve um pedestre parado quando ela se aproxima e quando se afasta?`,
          steps: [r`Aproximando: $700\cdot\frac{340}{320}=743{,}75$ Hz.`, r`Afastando: $700\cdot\frac{340}{360}=661$ Hz.`],
          answer: r`$\approx744$ Hz e $\approx661$ Hz`,
        },
      ],
    },
    {
      id: "mach",
      title: "Ondas de choque",
      blocks: [
        {
          type: "text",
          text: r`Se a fonte anda mais rápido que o som, ela ultrapassa as próprias frentes de onda, que se acumulam num **cone de Mach**. Quando o cone passa por você, ouve-se o estrondo sônico.`,
        },
        {
          type: "formula",
          title: "Cone de Mach",
          text: r`$$\sin\theta=\frac{v}{v_f}=\frac1{\text{Mach}}$$ $\theta$ é o semiângulo do cone. Quanto mais rápido, mais fechado o cone.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Uma fonte se aproxima: a frequência percebida é maior ou menor?`, r`Frentes comprimidas.`, [r`A fonte persegue as próprias ondas: o comprimento de onda à frente dela fica menor.`, r`Mesmo $v$ com $\lambda$ menor: frequência maior.`], r`Maior`, {
        takeaway: r`Aproximando: mais agudo.`,
      }),
      exm(r`Observador a $34$ m/s indo em direção a uma fonte parada de $1000$ Hz ($v=340$).`, r`$f\frac{v+v_o}{v}$.`, [r`Observador se aproxima: sinal que aumenta, $+$ no numerador.`, r`$f'=1000\cdot\frac{340+34}{340}=1000\cdot1{,}1=1100$ Hz.`], r`$1100$ Hz`, {
        takeaway: r`Observador no numerador.`,
      }),
      exm(r`Fonte de $1000$ Hz se afasta a $34$ m/s de um observador parado.`, r`$f\frac{v}{v+v_f}$.`, [r`Fonte se afastando: sinal que diminui a frequência, $+$ no denominador.`, r`$f'=1000\cdot\frac{340}{374}\approx909$ Hz.`], r`$\approx909$ Hz`, {
        takeaway: r`Fonte no denominador.`,
      }),
      exm(r`O que é o estrondo sônico?`, r`Fonte mais rápida que o som.`, [r`Acima da velocidade do som, as frentes de onda se acumulam numa superfície cônica de alta pressão.`, r`Quando esse cone passa pelo observador, ele ouve um estrondo.`], r`A onda de choque de algo mais rápido que o som`, {
        takeaway: r`O estrondo dura todo o voo supersônico, não só o "momento de passar a barreira".`,
      }),
      exm(r`Se fonte e observador andam juntos, mesma velocidade, há Doppler?`, r`Velocidade relativa nula.`, [r`No numerador e no denominador aparece o mesmo $v_o=v_f$ com sinais que se compensam (um persegue, o outro foge).`, r`Sem vento relativo, $f'=f$.`], r`Não`, {
        takeaway: r`Sem movimento relativo, sem Doppler.`,
      }),
    ],
    [
      exm(r`Carro a $30$ m/s buzina ($400$ Hz) indo para um carro a $20$ m/s que vem em sentido oposto ($v=340$). Frequência ouvida?`, r`Ambos se aproximam.`, [r`Observador ($20$ m/s) se aproxima: $+$ em cima. Fonte ($30$ m/s) se aproxima: $-$ embaixo.`, r`$f'=400\cdot\frac{340+20}{340-30}=400\cdot\frac{360}{310}\approx465$ Hz.`], r`$\approx465$ Hz`, {
        takeaway: r`Aproximando dos dois lados: numerador cresce, denominador diminui.`,
      }),
      exm(r`Avião a Mach $2$. Semiângulo do cone?`, r`$\sin\theta=\frac1{2}$.`, [r`$\sin\theta=\frac{1}{\text{Mach}}=\frac12\Rightarrow\theta=30°$.`], r`$30°$`, {
        takeaway: r`$\sin\theta=1/\text{Mach}$.`,
      }),
      exm(r`Morcego a $10$ m/s emite $40$ kHz para uma parede. Frequência do eco que ele ouve ($v=340$)?`, r`Parede recebe e reflete; morcego é observador indo ao encontro.`, [r`**Passo 1:** a parede (parada) ouve a fonte que se aproxima: $f_1=40\cdot\frac{340}{340-10}$.`, r`**Passo 2:** a parede reemite $f_1$; o morcego, como observador, se aproxima: $f'=f_1\cdot\frac{340+10}{340}$.`, r`Juntando: $f'=40\cdot\frac{350}{330}\approx42{,}4$ kHz.`], r`$\approx42{,}4$ kHz`, {
        takeaway: r`Eco: alvo ouve, depois reemite. Dois Dopplers.`,
      }),
      exm(r`Trem buzina passando: ouve-se $520$ Hz chegando e $480$ Hz indo. Velocidade do trem ($v=340$)?`, r`$\frac{520}{480}=\frac{340+v_f}{340-v_f}$.`, [r`Chegando: $520=f\frac{340}{340-v_f}$. Indo: $480=f\frac{340}{340+v_f}$.`, r`Dividindo, $f$ some: $\frac{520}{480}=\frac{340+v_f}{340-v_f}$.`, r`$1{,}0833(340-v_f)=340+v_f\Rightarrow28{,}33=2{,}0833v_f$.`], r`$\approx13{,}6$ m/s`, {
        takeaway: r`Dividir as duas equações elimina a frequência desconhecida.`,
      }),
      exm(r`Frequência própria da buzina do trem anterior.`, r`$520=f\frac{340}{340-13{,}6}$.`, [r`Use a equação de aproximação com $v_f=13{,}6$: $f=520\cdot\frac{340-13{,}6}{340}=520\cdot\frac{326{,}4}{340}\approx499$ Hz.`], r`$\approx499$ Hz`, {
        takeaway: r`A frequência própria fica entre a de chegada e a de saída.`,
      }),
    ],
    [
      exm(r`Radar de polícia (ondas a $c$): para $v\ll c$, $\Delta f\approx2f\frac vc$. Carro a $30$ m/s, radar de $24$ GHz.`, r`Dupla passagem.`, [r`O fator $2$ vem dos dois Dopplers (carro recebe e reemite).`, r`$\frac vc=\frac{30}{3\times10^8}=10^{-7}$; $\Delta f=2\cdot24\times10^9\cdot10^{-7}=4{,}8\times10^3$ Hz.`], r`$4{,}8$ kHz`, {
        takeaway: r`Radar: $\Delta f\approx2fv/c$.`,
      }),
      exm(r`Ultrassom de $5$ MHz no sangue ($1540$ m/s) refletido por hemácias a $0{,}2$ m/s se aproximando. Deslocamento de frequência?`, r`$2f\frac{v}{c_s}$.`, [r`Mesmo raciocínio do radar, com a velocidade do som no sangue.`, r`$\Delta f=2\cdot5\times10^6\cdot\frac{0{,}2}{1540}\approx1{,}3\times10^3$ Hz.`], r`$\approx1{,}3$ kHz`, {
        takeaway: r`É assim que o ultrassom Doppler mede o fluxo de sangue.`,
      }),
      exm(r`Avião a Mach $1{,}5$ voa a $8$ km de altura. Quando você ouve o estrondo, a que distância horizontal ele já está?`, r`O cone chega quando o avião já passou.`, [r`$\sin\theta=\frac{1}{1{,}5}=\frac23$, então $\tan\theta=0{,}894$.`, r`O cone toca você quando a borda dele passa: distância horizontal $\frac{h}{\tan\theta}=\frac{8}{0{,}894}$ km.`], r`Cerca de $8{,}9$ km à frente (na horizontal)`, {
        takeaway: r`O estrondo chega bem depois de o avião passar por cima.`,
      }),
      exm(r`Vento de $10$ m/s soprando da fonte para o observador, ambos parados. Há Doppler?`, r`Velocidades em relação ao ar.`, [r`No referencial do ar, fonte e observador andam juntos, com a mesma velocidade.`, r`Os fatores do numerador e do denominador se cancelam.`], r`Não: a frequência não muda`, {
        takeaway: r`Vento muda a velocidade do som, mas não a frequência, se ninguém se move entre si.`,
      }),
      exm(r`Fonte em círculo: um observador no centro ouve Doppler?`, r`Velocidade radial.`, [r`Só a componente da velocidade **ao longo da linha** fonte–observador importa.`, r`Em movimento circular em volta do observador, a velocidade é sempre perpendicular ao raio: componente radial zero.`], r`Não`, {
        takeaway: r`Doppler depende só da velocidade radial.`,
      }),
    ],
    [
      exm(r`Deduza $f'=f\frac{v}{v-v_f}$ para fonte se aproximando.`, r`Comprimento de onda à frente.`, [r`Em um período $T$, a frente anda $vT$ e a fonte anda $v_fT$ atrás dela.`, r`Distância entre frentes à frente da fonte: $\lambda'=(v-v_f)T$.`, r`$f'=\frac{v}{\lambda'}=\frac{v}{(v-v_f)T}=f\frac{v}{v-v_f}$.`], r`$f'=f\,v/(v-v_f)$`, {
        takeaway: r`Fonte em movimento muda $\lambda$ no meio.`,
      }),
      exm(r`Por que o Doppler da fonte e o do observador não são simétricos para o som?`, r`Existe o meio.`, [r`O som tem um referencial privilegiado (o ar); mover a fonte muda $\lambda$, mover o observador muda a taxa com que ele cruza as frentes.`], r`O ar define um referencial: os dois efeitos são físicos diferentes`, {
        takeaway: r`Para a luz não há meio, e o Doppler depende só da velocidade relativa.`,
      }),
      exm(r`Batimento entre o som direto de um diapasão de $500$ Hz parado e seu eco numa parede que se aproxima a $1$ m/s ($v=340$).`, r`Eco: $500\frac{341}{339}$.`, [r`Parede (observador) se aproxima: recebe $500\frac{341}{340}$; ao reemitir (fonte se aproximando): multiplica por $\frac{340}{339}$.`, r`Eco: $500\frac{341}{339}\approx502{,}95$ Hz.`, r`Batimento com o som direto: $\approx2{,}95$ Hz.`], r`$\approx2{,}95$ Hz`, {
        takeaway: r`Doppler + batimento mede velocidades pequenas com precisão.`,
      }),
      exm(r`Estrela se afastando: comprimento de onda de uma linha de $656{,}3$ nm medido como $662{,}9$ nm. Velocidade ($v\ll c$)?`, r`$\frac{\Delta\lambda}{\lambda}=\frac vc$.`, [r`$\Delta\lambda=662{,}9-656{,}3=6{,}6$ nm (desvio para o vermelho: afastando).`, r`$v=\frac{6{,}6}{656{,}3}c\approx0{,}01c\approx3\times10^6$ m/s.`], r`$\approx3\times10^6$ m/s`, {
        takeaway: r`Desvio para o vermelho = afastamento.`,
      }),
      exm(r`Fonte parada, observador com velocidade igual à do som, afastando-se. O que ele ouve?`, r`$f\frac{v-v_o}{v}$.`, [r`$f'=f\frac{v-v}{v}=0$.`, r`Ele anda junto com as frentes de onda, que nunca o alcançam.`], r`Nada: a onda nunca o alcança`, {
        takeaway: r`Casos-limite ajudam a checar o sinal da fórmula.`,
      }),
    ],
  ],
  moreTopics: [],
};
