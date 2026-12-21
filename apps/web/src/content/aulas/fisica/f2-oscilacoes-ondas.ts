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
          text: r`Uma massa na ponta de uma mola, um pêndulo balançando devagar, uma corda de violão vibrando: todos esses movimentos repetem o mesmo vai e vem em torno de uma posição de equilíbrio. O modelo mais importante de todos — porque quase toda pequena vibração na natureza se comporta assim — é o **Movimento Harmônico Simples (MHS)**, que surge sempre que a força que puxa o corpo de volta ao centro é proporcional ao afastamento: $F = -kx$.`,
        },
        {
          type: "intuition",
          title: "O segredo do sinal negativo",
          text: r`Em $F=-kx$, o sinal de menos diz que a força é **restauradora**: se você puxa o corpo para a direita ($x>0$), a força aponta para a esquerda ($F<0$); se você empurra para a esquerda ($x<0$), a força empurra para a direita ($F>0$). Afastou o dobro? Volta com o dobro da força. Pela 2ª Lei de Newton ($m\ddot x = F$), a aceleração também fica proporcional a $-x$.`,
        },
        {
          type: "formula",
          title: "Equação diferencial e solução do MHS",
          text: r`$$\frac{d^2x}{dt^2}=-\omega^2x \quad\Longrightarrow\quad x(t)=A\cos(\omega t+\phi),\qquad T=\frac{2\pi}{\omega},\quad f=\frac{1}{T}=\frac{\omega}{2\pi}$$`,
        },
        {
          type: "list",
          items: [
            r`**Como reconhecer o MHS:** sempre que você chegar em $\ddot x = -(\text{número positivo})\cdot x$, o movimento é harmônico simples e esse número positivo é $\omega^2$.`,
            r`**$A$ (amplitude, em m):** é o afastamento máximo a partir do equilíbrio ($x=0$). Como $-1\le\cos(\dots)\le 1$, o corpo fica sempre entre $-A$ e $+A$.`,
            r`**$\omega$ (frequência angular, em rad/s) vs. $f$ (frequência, em Hz):** $f$ conta quantos ciclos completos acontecem por segundo; $\omega = 2\pi f$ mede quantos radianos de fase passam por segundo.`,
            r`**$\phi$ (constante de fase, em rad):** define em que ponto do ciclo o movimento está no instante inicial $t=0$.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "Se eu soltar a massa de mais longe, o período aumenta?" **Não!** No MHS ideal, $T$ depende apenas de $\omega$ (ou seja, das características do sistema, como massa e mola), e nunca da amplitude $A$. Soltar de mais longe aumenta a distância a percorrer, mas também aumenta a força e a velocidade na mesma medida — o tempo de uma ida e volta continua idêntico.`,
        },
        {
          type: "checkpoint",
          question: r`Um oscilador obedece à equação $\ddot x = -16x$ (em unidades do SI). Qual é o período $T$ dessa oscilação?`,
          options: [
            {
              label: r`$\dfrac{\pi}{8}\text{ s}$`,
              feedback: r`Cuidado! Na equação $\ddot x = -\omega^2 x$, o número $16$ é $\omega^2$, e não $\omega$. Tire a raiz quadrada primeiro: $\omega = \sqrt{16} = 4\text{ rad/s}$.`,
            },
            {
              label: r`$\dfrac{\pi}{2}\text{ s}$`,
              correct: true,
              feedback: r`Exato! Comparando $\ddot x=-16x$ com $\ddot x=-\omega^2 x$, temos $\omega^2=16 \implies \omega=4\text{ rad/s}$. Então $T=\dfrac{2\pi}{\omega}=\dfrac{2\pi}{4}=\dfrac{\pi}{2}\text{ s}$.`,
            },
            {
              label: r`$8\pi\text{ s}$`,
              feedback: r`Inverteu a relação entre $T$ e $\omega$: quanto maior $\omega$, mais rápida é a oscilação e menor é o período ($T=2\pi/\omega$).`,
            },
          ],
        },
      ],
    },
    {
      id: "velocidade",
      title: "Velocidade, aceleração e o círculo",
      blocks: [
        {
          type: "text",
          text: r`Tendo a posição $x(t)=A\cos(\omega t+\phi)$, basta derivar em relação ao tempo para obter a velocidade $v(t)=\dot x(t)$ e derivar mais uma vez para achar a aceleração $a(t)=\ddot x(t)$. Mas antes de olhar as fórmulas, vale enxergar de onde esses senos e cossenos surgem geometricamente.`,
        },
        {
          type: "intuition",
          title: "O MHS é a sombra de um movimento circular",
          text: r`Imagine uma bolinha girando com velocidade angular constante $\omega$ em um círculo de raio $A$. Se uma lanterna iluminar o círculo de lado, a sombra da bolinha projetada no eixo $x$ faz $x(t)=A\cos(\omega t+\phi)$ — exatamente um MHS! Nos extremos ($x=\pm A$), a bolinha está indo perpendicularmente à parede da sombra, então a sombra para ($v=0$); no centro ($x=0$), a bolinha anda paralela à parede, então a sombra tem velocidade máxima ($v_{\max}=A\omega$).`,
        },
        {
          type: "formula",
          title: "Velocidade e aceleração no MHS",
          text: r`$$v(t)=-A\omega\sin(\omega t+\phi),\qquad a(t)=-A\omega^2\cos(\omega t+\phi)=-\omega^2x$$ $$v_{\max}=A\omega,\qquad a_{\max}=A\omega^2,\qquad v=\pm\omega\sqrt{A^2-x^2}$$`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráficos normalizados de posição x/A = cos(t) e velocidade v/(Aω) = -sin(t) ao longo de um ciclo completo.",
            caption: "Quando a posição x é máxima (t = 0), a velocidade é zero. Quando o corpo passa pelo centro (x = 0, em t = π/2), a velocidade atinge o módulo máximo.",
            x: [0, 6.28],
            y: [-1.2, 1.2],
            curves: [
              { f: (t) => Math.cos(t), label: "x / A = cos(ωt)", color: 1 },
              { f: (t) => -Math.sin(t), label: "v / (Aω) = -sen(ωt)", color: 2, dashed: true },
            ],
          },
        },
        {
          type: "compare",
          title: "O que acontece no centro vs. nos extremos",
          left: {
            label: "No equilíbrio (x = 0)",
            tone: "good",
            items: [
              r`Velocidade tem módulo **máximo**: $|v| = A\omega$.`,
              r`Força e aceleração são **zero**: $a = -\omega^2(0) = 0$.`,
              r`O corpo não para aqui porque chega com inércia do caminho inteiro.`,
            ],
          },
          right: {
            label: "Nos extremos (x = ±A)",
            tone: "neutral",
            items: [
              r`Velocidade é **zero**: o corpo para um instante para inverter o sentido.`,
              r`Força e aceleração são **máximas**: $|a| = A\omega^2$.`,
              r`A aceleração aponta sempre de volta para o centro.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Lendo parâmetros de x(t)",
          open: true,
          statement: r`Um corpo oscila segundo $x(t)=0{,}1\cos(4t)$ (em unidades do SI). Determine amplitude, frequência angular, período, frequência, velocidade máxima e aceleração máxima.`,
          understand: r`A equação já está na forma padrão $x(t)=A\cos(\omega t+\phi)$. Vamos comparar termo a termo para extrair $A$, $\omega$ e $\phi$, e depois calcular $T$, $f$, $v_{\max}$ e $a_{\max}$.`,
          steps: [
            r`**Leia $A$, $\omega$ e $\phi$ direto da equação:** comparando $0{,}1\cos(4t)$ com $A\cos(\omega t+\phi)$, temos $A=0{,}1\text{ m}$, $\omega=4\text{ rad/s}$ e $\phi=0$.`,
            r`**Calcule o período $T$ e a frequência $f$:** $$T=\frac{2\pi}{\omega}=\frac{2\pi}{4}=\frac{\pi}{2}\approx1{,}57\text{ s},\qquad f=\frac{1}{T}=\frac{4}{2\pi}\approx0{,}64\text{ Hz}.$$`,
            r`**Calcule os módulos máximos de velocidade e aceleração:** $$v_{\max}=A\omega=0{,}1\cdot4=0{,}4\text{ m/s},\qquad a_{\max}=A\omega^2=0{,}1\cdot4^2=1{,}6\text{ m/s}^2.$$`,
          ],
          answer: r`$A=0{,}1\text{ m}$, $\omega=4\text{ rad/s}$, $T\approx1{,}57\text{ s}$, $f\approx0{,}64\text{ Hz}$, $v_{\max}=0{,}4\text{ m/s}$ e $a_{\max}=1{,}6\text{ m/s}^2$`,
          takeaway: r`Se o argumento do cosseno estiver em rad/s vezes $t$, o coeficiente de $t$ já é $\omega$ (não $f$).`,
        },
      ],
    },
    {
      id: "condicoes",
      title: "Achando A e φ a partir do início",
      blocks: [
        {
          type: "text",
          text: r`Na maioria dos problemas, o enunciado não entrega $A$ e $\phi$ prontos: ele informa a posição inicial $x_0=x(0)$ e a velocidade inicial $v_0=v(0)$. Fazendo $t=0$ nas equações do MHS, obtemos o sistema $x_0 = A\cos\phi$ e $v_0 = -A\omega\sin\phi$.`,
        },
        {
          type: "formula",
          title: "Amplitude e fase pelas condições iniciais",
          text: r`$$A=\sqrt{x_0^2+\left(\frac{v_0}{\omega}\right)^2},\qquad \tan\phi=-\frac{v_0}{\omega x_0}$$`,
        },
        {
          type: "recipe",
          title: "Como achar A e φ sem errar o quadrante",
          steps: [
            r`**Calcule $A$ primeiro:** use $A=\sqrt{x_0^2+(v_0/\omega)^2}$ (a amplitude é sempre positiva; se $v_0\ne 0$, note que $A>|x_0|$).`,
            r`**Determine os sinais de $\cos\phi$ e $\sin\phi$:** de $x_0=A\cos\phi$ e $v_0=-A\omega\sin\phi$, sabemos que $\cos\phi=\dfrac{x_0}{A}$ e $\sin\phi=-\dfrac{v_0}{A\omega}$.`,
            r`**Escolha o quadrante certo:** use $\tan\phi=-\dfrac{v_0}{\omega x_0}$ junto com os sinais de $\cos\phi$ e $\sin\phi$ para decidir entre $\phi$ e $\phi+\pi$.`,
          ],
        },
        {
          type: "list",
          items: [
            r`**Solto do repouso em $x_0>0$:** $v_0=0 \implies A=x_0$, $\cos\phi=1$ e $\sin\phi=0 \implies \phi=0$.`,
            r`**Passando pelo centro ($x_0=0$) para a direita ($v_0>0$):** $\cos\phi=0$ e $\sin\phi=-1 \implies \phi=-\frac{\pi}{2}$.`,
            r`**Passando pelo centro ($x_0=0$) para a esquerda ($v_0<0$):** $\cos\phi=0$ e $\sin\phi=+1 \implies \phi=+\frac{\pi}{2}$.`,
          ],
        },
        {
          type: "warning",
          text: r`A função $\arctan$ da calculadora sempre devolve ângulos entre $-\frac{\pi}{2}$ e $+\frac{\pi}{2}$ (onde $\cos\phi \ge 0$). Se $x_0 < 0$, $\cos\phi$ é negativo e o ângulo real está do outro lado do círculo: **some $\pi$** ao resultado da calculadora.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Achando amplitude e fase inicial",
          open: true,
          statement: r`Um oscilador com $\omega=2\text{ rad/s}$ começa em $t=0$ na posição $x_0=0{,}1\text{ m}$ com velocidade $v_0=-0{,}2\text{ m/s}$. Escreva $x(t)$.`,
          understand: r`Como temos $x_0$ e $v_0$, primeiro encontramos $A$ pela fórmula quadrática e depois usamos os sinais de $x_0$ e $v_0$ para travar o quadrante exato de $\phi$.`,
          steps: [
            r`**Calcule a razão $v_0/\omega$:** $$\frac{v_0}{\omega}=\frac{-0{,}2}{2}=-0{,}1\text{ m}.$$`,
            r`**Ache a amplitude $A$:** $$A=\sqrt{x_0^2+\left(\frac{v_0}{\omega}\right)^2}=\sqrt{(0{,}1)^2+(-0{,}1)^2}=\sqrt{0{,}02}=0{,}1\sqrt{2}\approx0{,}141\text{ m}.$$`,
            r`**Ache a fase $\phi$:** $$\tan\phi=-\frac{v_0}{\omega x_0}=-\frac{-0{,}1}{0{,}1}=+1.$$ Isso dá $\phi=\frac{\pi}{4}$ ou $\phi=-\frac{3\pi}{4}$. Como $x_0=A\cos\phi>0$, precisamos de $\cos\phi>0$ (e de fato $\sin\phi=-\frac{v_0}{A\omega}>0$), logo $\phi=\frac{\pi}{4}$.`,
          ],
          answer: r`$x(t)=0{,}1\sqrt{2}\cos\left(2t+\dfrac{\pi}{4}\right)\text{ m}$`,
          pitfalls: [
            r`Esquecer o sinal de menos em $\tan\phi = -\frac{v_0}{\omega x_0}$ (ele vem da derivada do cosseno: $\frac{d}{dt}\cos u = -\sin u$).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Um bloco em MHS com $x(t)=A\cos(\omega t+\phi)$ passa pela origem ($x_0=0$) movendo-se no sentido positivo ($v_0>0$) em $t=0$. Qual deve ser a fase $\phi$?`,
          options: [
            {
              label: r`$\phi=0$`,
              feedback: r`Se $\phi=0$, então $x(0)=A\cos 0 = A$, ou seja, o corpo começaria no extremo direito, e não na origem.`,
            },
            {
              label: r`$\phi=+\dfrac{\pi}{2}$`,
              feedback: r`Com $\phi=+\pi/2$, temos $x(0)=0$, mas $v(0)=-A\omega\sin(\pi/2)=-A\omega < 0$ (indo para a esquerda).`,
            },
            {
              label: r`$\phi=-\dfrac{\pi}{2}$`,
              correct: true,
              feedback: r`Isso! $x(0)=A\cos(-\pi/2)=0$ e $v(0)=-A\omega\sin(-\pi/2)=+A\omega > 0$, exatamente passando pelo centro para a direita.`,
            },
          ],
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
          text: r`O bloco preso a uma mola horizontal sem atrito é o exemplo mais limpo de MHS. Pela Lei de Hooke, a força da mola é $F=-kx$, onde $k$ é a constante elástica (rigidez da mola, em N/m) e $x$ é a deformação em relação ao comprimento natural. Aplicando a 2ª Lei de Newton, temos $m\ddot x=-kx$, isto é, $\ddot x=-\frac{k}{m}x$. Comparando com a equação geral $\ddot x=-\omega^2x$, sai direto $\omega^2=\frac{k}{m}$.`,
        },
        {
          type: "intuition",
          title: "Mola dura vs. massa pesada",
          text: r`Pense no que muda o ritmo da oscilação: uma **mola mais dura** ($k$ maior) puxa o bloco com mais força de volta ao centro, então o sistema oscila mais rápido ($\omega$ sobe, $T$ cai). Já uma **massa maior** ($m$ maior) tem mais inércia e resiste a acelerar, então vai e volta mais devagar ($\omega$ cai, $T$ sobe).`,
        },
        {
          type: "formula",
          title: "Frequência angular e período do massa-mola",
          text: r`$$m\ddot x=-kx,\qquad \omega=\sqrt{\frac{k}{m}},\qquad T=2\pi\sqrt{\frac{m}{k}},\qquad f=\frac{1}{2\pi}\sqrt{\frac{k}{m}}$$ O período não depende da amplitude nem da gravidade.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** na hora da prova dá branco — é $\sqrt{m/k}$ ou $\sqrt{k/m}$? Use o bom senso físico: massa maior deixa a oscilação mais lenta (período maior), então $m$ fica **em cima** no período ($T=2\pi\sqrt{m/k}$) e **embaixo** na frequência ($\omega=\sqrt{k/m}$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Frequência angular, período e frequência",
          open: true,
          statement: r`Um bloco de massa $m=0{,}5\text{ kg}$ oscila preso a uma mola ideal de constante $k=200\text{ N/m}$ sobre uma superfície sem atrito. Calcule $\omega$, $T$ e $f$.`,
          understand: r`Temos $m$ e $k$ no SI. Vamos achar $\omega=\sqrt{k/m}$ primeiro, porque a divisão dá um quadrado perfeito, e depois passar para $T$ e $f$.`,
          steps: [
            r`**Calcule a frequência angular $\omega$:** $$\omega=\sqrt{\frac{k}{m}}=\sqrt{\frac{200}{0{,}5}}=\sqrt{400}=20\text{ rad/s}.$$`,
            r`**Calcule o período $T$:** $$T=\frac{2\pi}{\omega}=\frac{2\pi}{20}=\frac{\pi}{10}\approx0{,}314\text{ s}.$$`,
            r`**Calcule a frequência $f$:** $$f=\frac{1}{T}=\frac{10}{\pi}\approx3{,}18\text{ Hz}.$$`,
          ],
          answer: r`$\omega=20\text{ rad/s}$, $T\approx0{,}31\text{ s}$ e $f\approx3{,}18\text{ Hz}$`,
          takeaway: r`Dividir por $0{,}5$ é multiplicar por $2$: sempre simplifique $k/m$ antes de tirar a raiz.`,
        },
        {
          type: "checkpoint",
          question: r`Se trocarmos o bloco de massa $m$ por outro de massa $4m$ na mesma mola, o que acontece com o período $T$?`,
          options: [
            {
              label: r`Quadruplica ($4T$)`,
              feedback: r`Quase: a massa quadruplicou, mas $m$ está dentro de uma raiz quadrada em $T=2\pi\sqrt{m/k}$.`,
            },
            {
              label: r`Dobra ($2T$)`,
              correct: true,
              feedback: r`Perfeito! Como $T\propto\sqrt{m}$, multiplicar a massa por $4$ multiplica o período por $\sqrt{4}=2$.`,
            },
            {
              label: r`Cai pela metade ($T/2$)`,
              feedback: r`Um bloco mais pesado tem mais inércia e oscila mais devagar, portanto o período aumenta (não diminui).`,
            },
          ],
        },
      ],
    },
    {
      id: "vertical",
      title: "Mola vertical",
      blocks: [
        {
          type: "text",
          text: r`Quando você pendura a massa na vertical, o peso $mg$ estica a mola até atingir um **novo equilíbrio** a uma distância $\Delta=\frac{mg}{k}$ abaixo do comprimento natural. Agora vem a mágica: se você deslocar o bloco de uma distância $y$ a partir desse equilíbrio esticado, o peso e o estiramento inicial $k\Delta$ **se cancelam**! A força resultante volta a ser simplesmente $-ky$.`,
        },
        {
          type: "intuition",
          title: "O que a gravidade faz (e o que ela NÃO faz)",
          text: r`A gravidade constante só **desloca o centro da oscilação** para baixo em $\Delta=mg/k$. Ela **não muda** a frequência angular $\omega=\sqrt{k/m}$ nem o período $T=2\pi\sqrt{m/k}$. Um massa-mola oscila exatamente com o mesmo período na horizontal, na vertical ou até na Lua!`,
        },
        {
          type: "formula",
          title: "Atalho da mola vertical",
          text: r`$$k\Delta=mg \implies \frac{m}{k}=\frac{\Delta}{g} \quad\Longrightarrow\quad T=2\pi\sqrt{\frac{\Delta}{g}}$$ Se o enunciado der só quanto a mola esticou parada ($\Delta$), você acha $T$ sem precisar saber $m$ nem $k$.`,
        },
        {
          type: "warning",
          text: r`Meça o deslocamento e a amplitude $A$ **a partir da posição de equilíbrio com a massa pendurada**, nunca a partir da mola vazia. Se a massa esticou a mola em $5\text{ cm}$ para equilibrar e você puxa mais $3\text{ cm}$ para baixo e solta, a amplitude é $A=3\text{ cm}$ (e não $8\text{ cm}$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Mola vertical sem m nem k",
          open: true,
          statement: r`Uma massa pendurada numa mola vertical fica em repouso após esticá-la em $\Delta=10\text{ cm}$. Em seguida, puxamos a massa $4\text{ cm}$ abaixo dessa posição de equilíbrio e a soltamos do repouso. Determine a amplitude e o período ($g=10\text{ m/s}^2$).`,
          understand: r`Não sabemos nem $m$ nem $k$, mas sabemos a deformação de equilíbrio $\Delta$, que amarra a razão $m/k=\Delta/g$. Também precisamos separar o estiramento estático da amplitude da oscilação.`,
          steps: [
            r`**Identifique a amplitude $A$:** o movimento ocorre em torno do equilíbrio estático (onde a mola já está $10\text{ cm}$ esticada). Como puxamos $4\text{ cm}$ além desse equilíbrio e soltamos do repouso, $A=4\text{ cm}=0{,}04\text{ m}$.`,
            r`**Converta $\Delta$ para metros:** $\Delta=10\text{ cm}=0{,}10\text{ m}$.`,
            r`**Use o atalho $T=2\pi\sqrt{\Delta/g}$:** $$T=2\pi\sqrt{\frac{0{,}10}{10}}=2\pi\sqrt{0{,}01}=2\pi\cdot0{,}1\approx0{,}63\text{ s}.$$`,
          ],
          answer: r`$A=4\text{ cm}$ e $T\approx0{,}63\text{ s}$`,
          pitfalls: [
            r`Somar $10+4=14\text{ cm}$ como amplitude, ou usar $\Delta=10\text{ cm}$ sem converter para metros.`,
          ],
        },
      ],
    },
    {
      id: "associacao",
      title: "Associação de molas",
      blocks: [
        {
          type: "text",
          text: r`Quando um bloco está ligado a mais de uma mola, não é preciso deduzir a EDO do zero toda vez: você pode combinar as molas em uma única **mola equivalente** de constante $k_{eq}$ e usar $T=2\pi\sqrt{m/k_{eq}}$.`,
        },
        {
          type: "formula",
          title: "Constante elástica equivalente",
          text: r`$$\text{Paralelo: }k_{eq}=k_1+k_2,\qquad \text{Série: }\frac{1}{k_{eq}}=\frac{1}{k_1}+\frac{1}{k_2}=\frac{k_1+k_2}{k_1k_2}$$`,
        },
        {
          type: "compare",
          title: "Paralelo vs. Série (cuidado para não inverter com resistores!)",
          left: {
            label: "Molas em paralelo",
            tone: "good",
            items: [
              r`Ambas sofrem a **mesma deformação $x$** e empurram o bloco juntas.`,
              r`As forças se somam: $F=-(k_1+k_2)x$, deixando o sistema **mais duro** ($k_{eq}=k_1+k_2$).`,
              r`Inclui também o caso de um bloco **entre duas molas** presas em paredes opostas: deslocou $x$, uma estica $x$ e a outra comprime $x$, e as duas puxam de volta!`,
            ],
          },
          right: {
            label: "Molas em série",
            tone: "neutral",
            items: [
              r`Uma mola na ponta da outra: ambas sentem a **mesma força $F$**.`,
              r`As deformações se somam ($x=x_1+x_2$), deixando o conjunto **mais mole** ($1/k_{eq}=1/k_1+1/k_2$).`,
              r`Caso clássico: cortar uma mola $k$ ao meio dá duas metades mais curtas, cada uma com constante **$2k$** (pois duas de $2k$ em série devolvem $k$).`,
            ],
          },
        },
        {
          type: "checkpoint",
          question: r`Um bloco de massa $m$ está preso entre duas molas idênticas de constante $k$, cada uma fixada em uma parede oposta. Qual é a constante equivalente $k_{eq}$ do sistema?`,
          options: [
            {
              label: r`$k/2$`,
              feedback: r`Cuidado! $k/2$ seria se as molas estivessem em série (uma na ponta da outra). Aqui o bloco está entre elas: se você move o bloco de $x$, **ambas** as molas deformam $x$ e empurram na mesma direção de retorno.`,
            },
            {
              label: r`$2k$`,
              correct: true,
              feedback: r`Correto! Ao deslocar $x$ para a direita, a mola da esquerda estica $x$ (puxa para a esquerda com $kx$) e a da direita comprime $x$ (empurra para a esquerda com $kx$). Total: $F=-2kx$, logo atuam em paralelo com $k_{eq}=2k$.`,
            },
            {
              label: r`$k$`,
              feedback: r`As duas molas contribuem juntas para restaurar o bloco ao equilíbrio, então a rigidez total dobra.`,
            },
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
          text: r`Quando não há atrito, a energia mecânica total do oscilador se conserva e fica apenas trocando de forma a cada instante: nos **extremos** ($x=\pm A$), o corpo para ($v=0$) e toda a energia está armazenada na mola (potencial elástica $U$); no **centro** ($x=0$), a mola está relaxada ($U=0$) e toda a energia vira movimento (cinética $K$).`,
        },
        {
          type: "intuition",
          title: "Um tanque de energia com soma constante",
          text: r`Pense na energia total $E=\frac{1}{2}kA^2$ como um balde cheio com capacidade fixa. O que falta na energia potencial $U=\frac{1}{2}kx^2$ é exatamente o que está na cinética $K=\frac{1}{2}mv^2$. Por isso, usar conservação de energia é o atalho mais rápido para ligar posição $x$ e velocidade $v$ sem precisar descobrir o tempo $t$.`,
        },
        {
          type: "formula",
          title: "Energias e velocidade em qualquer posição",
          text: r`$$E=\frac{1}{2}kA^2=\frac{1}{2}mv_{\max}^2=\frac{1}{2}mv^2+\frac{1}{2}kx^2,\qquad v=\pm\omega\sqrt{A^2-x^2}$$ Ao longo de um ciclo completo, metade da energia média é cinética e metade é potencial: $\bar K=\bar U=\dfrac{E}{2}$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola da energia potencial U(x) = x² e reta horizontal da energia total E = 1, mostrando o movimento preso entre -1 e 1.",
            caption: "A energia total E é constante (linha tracejada). A altura da parábola é a energia potencial U(x), e a distância vertical até a linha tracejada é a energia cinética K(x) = E - U(x).",
            x: [-1.25, 1.25],
            y: [0, 1.4],
            curves: [
              { f: (x) => x * x, label: "U(x) = ½kx²", color: 1 },
              { f: () => 1, label: "E total = ½kA²", color: 2, dashed: true },
            ],
            points: [
              { x: -1, y: 1, label: "-A" },
              { x: 1, y: 1, label: "+A" },
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Energia total pela amplitude:** $E=\frac{1}{2}kA^2$ (avaliada nos extremos, onde $v=0$). Note que $E\propto A^2$: dobrar a amplitude **quadruplica** a energia.`,
            r`**Energia total pela velocidade máxima:** $E=\frac{1}{2}mv_{\max}^2$ (avaliada no equilíbrio, onde $x=0$).`,
            r`**Cinética em qualquer ponto:** $K=E-U=\frac{1}{2}k(A^2-x^2)$.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "na metade da amplitude ($x=A/2$), a energia está dividida meio a meio ($K=U$)?" **Não!** A energia potencial cresce com o **quadrado** de $x$: em $x=A/2$, $U=\frac{1}{2}k\left(\frac{A}{2}\right)^2=\frac{E}{4}$ ($25\%$ potencial e $75\%$ cinética). A divisão meio a meio acontece só em $x=\pm\frac{A}{\sqrt{2}}\approx\pm0{,}71A$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Energia total, velocidade máxima e ponto onde K = U",
          open: true,
          statement: r`Um sistema massa-mola com $m=0{,}5\text{ kg}$ e $k=400\text{ N/m}$ oscila com amplitude $A=0{,}05\text{ m}$. Calcule a energia total $E$, a velocidade máxima $v_{\max}$ e as posições onde $K=U$.`,
          understand: r`A energia total sai direto de $E=\frac{1}{2}kA^2$. Igualando essa energia a $\frac{1}{2}mv_{\max}^2$, achamos $v_{\max}$. Para o ponto onde $K=U$, basta lembrar que $K+U=E$, logo cada metade vale $E/2$.`,
          steps: [
            r`**Calcule a energia total $E$:** $$E=\frac{1}{2}kA^2=\frac{1}{2}\cdot400\cdot(0{,}05)^2=200\cdot0{,}0025=0{,}5\text{ J}.$$`,
            r`**Calcule a velocidade máxima $v_{\max}$:** no centro, $E=\frac{1}{2}mv_{\max}^2$, então $$0{,}5=\frac{1}{2}\cdot0{,}5\cdot v_{\max}^2 \implies v_{\max}^2=2 \implies v_{\max}=\sqrt{2}\approx1{,}41\text{ m/s}.$$`,
            r`**Ache onde $K=U$:** como $K+U=E$, ter $K=U$ significa $U=\frac{E}{2}$: $$\frac{1}{2}kx^2=\frac{1}{2}\left(\frac{1}{2}kA^2\right) \implies x^2=\frac{A^2}{2} \implies x=\pm\frac{A}{\sqrt{2}}=\pm\frac{0{,}05}{\sqrt{2}}\approx\pm0{,}035\text{ m}.$$`,
          ],
          answer: r`$E=0{,}5\text{ J}$, $v_{\max}\approx1{,}41\text{ m/s}$ e $x\approx\pm3{,}5\text{ cm}$`,
          takeaway: r`Para qualquer fração de energia, traduza tudo para $U/E = (x/A)^2$.`,
        },
        {
          type: "checkpoint",
          question: r`Se você dobrar a amplitude de um oscilador massa-mola (mantendo $m$ e $k$ iguais), o que acontece com a energia total $E$ e com o período $T$?`,
          options: [
            {
              label: r`$E$ dobra e $T$ dobra`,
              feedback: r`Duplo erro: $E=\frac{1}{2}kA^2$ cresce com o quadrado de $A$, e o período $T=2\pi\sqrt{m/k}$ não depende da amplitude.`,
            },
            {
              label: r`$E$ quadruplica e $T$ não muda`,
              correct: true,
              feedback: r`Exato! Como $E\propto A^2$, dobrar $A$ multiplica $E$ por $2^2=4$. Já $T=2\pi\sqrt{m/k}$ independe de $A$.`,
            },
            {
              label: r`$E$ quadruplica e $T$ dobra`,
              feedback: r`A parte da energia está certa ($E\propto A^2$), mas no MHS ideal o período nunca depende da amplitude.`,
            },
          ],
        },
      ],
    },
    {
      id: "minimo",
      title: "Por que o MHS aparece em todo lugar",
      blocks: [
        {
          type: "text",
          text: r`Mesmo sistemas que não têm mola nenhuma — como átomos ligados numa molécula, um pêndulo ou um navio balançando — se comportam quase exatamente como um MHS quando oscilam com amplitude pequena em torno de um equilíbrio estável. O motivo é geométrico e vem do Cálculo.`,
        },
        {
          type: "intuition",
          title: "Todo fundo de vale parece uma parábola",
          text: r`Em um equilíbrio estável $x_0$, a energia potencial $U(x)$ tem um **mínimo** (um "fundo de vale", onde a força $F=-U'(x_0)=0$ e a concavidade é para cima, $U''(x_0)>0$). Olhando bem de perto em torno de $x_0$ pela série de Taylor, qualquer curva suave se parece com uma parábola: $U(x)\approx U(x_0)+\frac{1}{2}U''(x_0)(x-x_0)^2$. E energia potencial parabólica é exatamente a energia de uma mola!`,
        },
        {
          type: "formula",
          title: "Constante elástica efetiva em torno de um mínimo",
          text: r`$$k_{ef}=\left.\frac{d^2U}{dx^2}\right|_{x_0},\qquad \omega=\sqrt{\frac{k_{ef}}{m}},\qquad T=2\pi\sqrt{\frac{m}{k_{ef}}}$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Frequência a partir do potencial U(x)",
          open: true,
          statement: r`Uma partícula de massa $m$ move-se em um potencial $U(x)=ax^2+bx^4$, com $a>0$ e $b>0$. Qual é a frequência angular $\omega$ para pequenas oscilações em torno de $x_0=0$?`,
          understand: r`Para pequenas oscilações em torno de um equilíbrio estável, confirmamos que $U'(x_0)=0$ e calculamos a segunda derivada $U''(x_0)$ para achar $k_{ef}$.`,
          steps: [
            r`**Verifique se $x_0=0$ é equilíbrio:** $$U'(x)=2ax+4bx^3 \implies U'(0)=0.$$ A força $-U'(0)$ é nula, então $x=0$ é de fato um ponto de equilíbrio.`,
            r`**Calcule a segunda derivada para achar $k_{ef}$:** $$U''(x)=2a+12bx^2 \implies k_{ef}=U''(0)=2a>0.$$ Como $k_{ef}>0$, é um mínimo estável.`,
            r`**Calcule $\omega$:** $$\omega=\sqrt{\frac{k_{ef}}{m}}=\sqrt{\frac{2a}{m}}.$$`,
          ],
          answer: r`$\omega=\sqrt{2a/m}$`,
          pitfalls: [
            r`Achar que $k_{ef}=a$ olhando para $ax^2$ e esquecer o fator $\frac{1}{2}$ de $U=\frac{1}{2}k_{ef}x^2$: como $ax^2=\frac{1}{2}(2a)x^2$, temos $k_{ef}=2a$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Em que posições de um oscilador harmônico a energia cinética vale $75\%$ da energia total ($K=\frac{3}{4}E$)?`,
          options: [
            {
              label: r`$x=\pm\dfrac{A}{2}$`,
              correct: true,
              feedback: r`Isso! Se $K=\frac{3}{4}E$, sobra $U=\frac{1}{4}E$ para a potencial. Como $U/E = x^2/A^2 = 1/4$, temos $x=\pm A/2$.`,
            },
            {
              label: r`$x=\pm\dfrac{A}{4}$`,
              feedback: r`Quase: $\frac{1}{4}$ é a razão das energias ($U/E$), mas $U$ vai com $x^2$, então você precisa tirar a raiz quadrada de $\frac{1}{4}$.`,
            },
            {
              label: r`$x=\pm\dfrac{A}{\sqrt{2}}$`,
              feedback: r`Em $x=\pm A/\sqrt{2}$, temos $U=\frac{1}{2}E$ e $K=\frac{1}{2}E$ ($50\%$ para cada).`,
            },
          ],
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
          text: r`Um pêndulo simples é uma massa pontual presa a um fio ideal de comprimento $L$. Quando você afasta o fio de um ângulo $\theta$, a tração cancela a componente radial do peso, enquanto a componente tangencial $-mg\sin\theta$ puxa a massa ao longo do arco $s=L\theta$. Pela 2ª Lei de Newton, $mL\ddot\theta = -mg\sin\theta$, ou seja, $\ddot\theta=-\frac{g}{L}\sin\theta$.`,
        },
        {
          type: "intuition",
          title: "Onde entra a aproximação de ângulos pequenos?",
          text: r`Por causa do $\sin\theta$, o pêndulo **não** é um MHS exato para ângulos grandes. Mas, quando $\theta$ é pequeno (medido em radianos, até uns $15^\circ\approx0{,}26\text{ rad}$), vale $\sin\theta\approx\theta$ com erro menor que $1\%$. Substituindo $\sin\theta$ por $\theta$, a equação vira $\ddot\theta=-\frac{g}{L}\theta$ — idêntica à do MHS com $\omega^2=\frac{g}{L}$.`,
        },
        {
          type: "formula",
          title: "Pêndulo simples (pequenas oscilações)",
          text: r`$$\ddot\theta=-\frac{g}{L}\sin\theta\approx-\frac{g}{L}\theta,\qquad \omega=\sqrt{\frac{g}{L}},\qquad T=2\pi\sqrt{\frac{L}{g}}$$ Vale para ângulos pequenos (até cerca de $15^\circ$).`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "um pêndulo mais pesado oscila mais devagar?" **Não!** Assim como na queda livre, a massa $m$ aparece nos dois lados de $mL\ddot\theta=-mg\sin\theta$ e cancela. Só importam o comprimento $L$ (medido do ponto de suspensão até o **centro de massa** do corpo) e a gravidade $g$.`,
        },
        {
          type: "list",
          items: [
            r`**$g$ efetivo em referenciais acelerados:** se o elevador acelera para cima com $a$, a "gravidade" aparente aumenta para $g_{ef}=g+a$; se acelera para baixo, $g_{ef}=g-a$; se acelera na horizontal com $a$, some vetorialmente: $g_{ef}=\sqrt{g^2+a^2}$.`,
            r`**Como medir $g$ no laboratório:** cronometre várias oscilações completas (ex.: $20$ ciclos) para diluir o erro de reação, divida pelo número de ciclos para achar $T$ e use $g=\frac{4\pi^2L}{T^2}$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Pêndulo dentro de um elevador",
          open: true,
          statement: r`Um pêndulo simples de comprimento $L=1{,}0\text{ m}$ está dentro de um elevador que sobe acelerando a $a=2{,}5\text{ m/s}^2$. Qual é o período de oscilação ($g=10\text{ m/s}^2$)?`,
          understand: r`Quando o elevador acelera para cima, o piso e o fio puxam tudo para cima com força extra: no referencial do elevador, tudo se comporta como se a gravidade fosse mais forte ($g_{ef}=g+a$).`,
          steps: [
            r`**Calcule a gravidade efetiva:** como a aceleração $a$ aponta para cima, $$g_{ef}=g+a=10+2{,}5=12{,}5\text{ m/s}^2.$$`,
            r`**Substitua $g_{ef}$ na fórmula do período:** $$T=2\pi\sqrt{\frac{L}{g_{ef}}}=2\pi\sqrt{\frac{1{,}0}{12{,}5}}=2\pi\sqrt{0{,}08}\approx2\pi\cdot0{,}283\approx1{,}78\text{ s}.$$`,
          ],
          answer: r`$T\approx1{,}78\text{ s}$ (mais rápido que os $\approx1{,}99\text{ s}$ no elevador parado)`,
          takeaway: r`Gravidade efetiva maior faz o pêndulo voltar mais depressa e diminui o período.`,
        },
        {
          type: "checkpoint",
          question: r`Para **dobrar** o período de um pêndulo simples sem mudar de lugar, o que você deve fazer com o comprimento $L$ do fio?`,
          options: [
            {
              label: r`Dobrar o comprimento ($2L$)`,
              feedback: r`Como $T=2\pi\sqrt{L/g}$, dobrar $L$ multiplica o período apenas por $\sqrt{2}\approx1{,}41$.`,
            },
            {
              label: r`Quadruplicar o comprimento ($4L$)`,
              correct: true,
              feedback: r`Exato! Como $T\propto\sqrt{L}$, para multiplicar $T$ por $2$ é preciso multiplicar $L$ por $2^2=4$.`,
            },
            {
              label: r`Dobrar a massa pendurada`,
              feedback: r`A massa não aparece em $T=2\pi\sqrt{L/g}$, portanto mudar a massa não altera o período.`,
            },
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
          text: r`Quando o objeto que oscila não é uma bolinha pontual na ponta de um fio leve — por exemplo, uma barra, um disco ou uma placa pendurada por um pino — a massa está espalhada pelo corpo. Em vez de $F=ma$, usamos a versão rotacional: **torque igual a momento de inércia vezes aceleração angular** ($\tau=I\ddot\theta$). O peso $mg$ age no centro de massa, a uma distância $d$ do pino, fazendo o torque restaurador $\tau=-mgd\sin\theta\approx-mgd\theta$.`,
        },
        {
          type: "formula",
          title: "Pêndulo físico e pêndulo de torção",
          text: r`$$T_{\text{físico}}=2\pi\sqrt{\frac{I}{mgd}},\qquad T_{\text{torção}}=2\pi\sqrt{\frac{I}{\kappa}}$$ Em que $d$ é a distância do eixo de suspensão ao centro de massa, $I$ é o momento de inércia em relação a esse eixo e $\kappa$ é a constante de torção do fio ($\tau=-\kappa\theta$, válida até para ângulos grandes).`,
        },
        {
          type: "warning",
          text: r`Erro campeão em provas: usar $I_{cm}$ direto na fórmula do pêndulo físico! O momento de inércia $I$ precisa ser calculado **em torno do eixo onde o corpo está pendurado**, usando o Teorema dos Eixos Paralelos: $I=I_{cm}+md^2$.`,
        },
        {
          type: "recipe",
          title: "Roteiro em 3 passos para pêndulo físico",
          steps: [
            r`Ache o centro de massa (CM) do corpo e meça a distância $d$ do eixo de suspensão até o CM.`,
            r`Calcule o momento de inércia **no eixo de suspensão**: $I=I_{cm}+md^2$.`,
            r`Substitua em $T=2\pi\sqrt{\dfrac{I}{mgd}}$ e verifique se $m$ cancela (em corpos homogêneos sempre cancela!).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Barra pendurada pela ponta",
          open: true,
          statement: r`Uma barra homogênea de comprimento $L=1{,}0\text{ m}$ e massa $m$ é pendurada por uma extremidade. Calcule o período de pequenas oscilações ($g=9{,}8\text{ m/s}^2$).`,
          understand: r`Como a barra tem massa distribuída, trata-se de um pêndulo físico. Precisamos de $d$ (do pino na ponta até o meio da barra) e de $I$ em relação à ponta.`,
          steps: [
            r`**Ache $d$:** o centro de massa de uma barra homogênea fica no meio, logo $d=\dfrac{L}{2}$.`,
            r`**Calcule $I$ na ponta:** em relação ao CM, $I_{cm}=\frac{1}{12}mL^2$. Pelos eixos paralelos: $$I=\frac{1}{12}mL^2+m\left(\frac{L}{2}\right)^2=\left(\frac{1}{12}+\frac{1}{4}\right)mL^2=\frac{1}{3}mL^2.$$`,
            r`**Substitua na fórmula do período:** $$T=2\pi\sqrt{\frac{\frac{1}{3}mL^2}{mg\frac{L}{2}}}=2\pi\sqrt{\frac{2L}{3g}}=2\pi\sqrt{\frac{2\cdot1{,}0}{3\cdot9{,}8}}\approx2\pi\sqrt{0{,}0680}\approx1{,}64\text{ s}.$$`,
          ],
          answer: r`$T\approx1{,}64\text{ s}$`,
          takeaway: r`Note que a barra oscila como um pêndulo simples de comprimento equivalente $L_{eq}=\frac{2}{3}L$.`,
        },
        {
          type: "checkpoint",
          question: r`Um disco homogêneo de massa $m$ e raio $R$ ($I_{cm}=\frac{1}{2}mR^2$) é pendurado por um prego bem na sua borda ($d=R$). Qual é o momento de inércia $I$ que você deve colocar na fórmula do pêndulo físico?`,
          options: [
            {
              label: r`$\frac{1}{2}mR^2$`,
              feedback: r`Esse é o $I_{cm}$ (em torno do centro do disco), mas o disco está girando em torno da **borda**, então falta somar $md^2$.`,
            },
            {
              label: r`$\frac{3}{2}mR^2$`,
              correct: true,
              feedback: r`Perfeito! Pelos eixos paralelos: $I=I_{cm}+md^2=\frac{1}{2}mR^2+mR^2=\frac{3}{2}mR^2$.`,
            },
            {
              label: r`$mR^2$`,
              feedback: r`$mR^2$ seria apenas o termo $md^2$ de uma massa pontual (ou um aro no centro), faltou somar $I_{cm}=\frac{1}{2}mR^2$.`,
            },
          ],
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
          text: r`No mundo real, nenhuma oscilação dura para sempre: a resistência do ar e o atrito retiram energia mecânica a cada ciclo. O modelo padrão para essa perda é uma força de arrasto viscoso proporcional à velocidade e contrária a ela, $F_{at}=-bv$, onde $b$ é a constante de amortecimento (em kg/s). Pela 2ª Lei de Newton, a equação do movimento vira $m\ddot x + b\dot x + kx = 0$.`,
        },
        {
          type: "intuition",
          title: "Envelope exponencial por fora, cosseno por dentro",
          text: r`Quando o atrito não é exagerado, o corpo ainda oscila, mas dentro de um "funil" exponencial que vai apertando a amplitude até zero. Na solução $x(t)=Ae^{-\frac{b}{2m}t}\cos(\omega't+\phi)$, o termo $\cos(\omega't+\phi)$ faz o vai e vem (um pouco mais lento que a frequência natural $\omega_0=\sqrt{k/m}$), enquanto $Ae^{-\frac{b}{2m}t}$ dita o encolhimento da amplitude.`,
        },
        {
          type: "formula",
          title: "Oscilador harmônico amortecido (subamortecido)",
          text: r`$$m\ddot x+b\dot x+kx=0,\qquad x(t)=Ae^{-\frac{b}{2m}t}\cos(\omega't+\phi),\qquad \omega'=\sqrt{\omega_0^2-\left(\frac{b}{2m}\right)^2}$$ onde $\omega_0=\sqrt{k/m}$ é a frequência natural sem atrito. O fator de qualidade é $Q=\dfrac{m\omega_0}{b}$ (quanto maior $Q$, mais ciclos o oscilador completa antes de parar).`,
        },
        {
          type: "plot",
          plot: {
            alt: "Curva de oscilação subamortecida x(t) = e^(-0.25t)cos(3t) limitada pelos envelopes exponenciais +e^(-0.25t) e -e^(-0.25t).",
            caption: "O cosseno faz a oscilação, enquanto o termo exponencial ±e^(-bt/2m) (tracejado) funciona como um envelope que encolhe a amplitude.",
            x: [0, 10],
            y: [-1.1, 1.1],
            curves: [
              { f: (t) => Math.exp(-0.25 * t) * Math.cos(3 * t), label: "x(t) subamortecido", color: 1 },
              { f: (t) => Math.exp(-0.25 * t), label: "+envelope e^(-bt/2m)", color: 2, dashed: true },
              { f: (t) => -Math.exp(-0.25 * t), label: "-envelope", color: 2, dashed: true },
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Subamortecido ($b < 2m\omega_0 = 2\sqrt{km}$):** o termo dentro da raiz de $\omega'$ é positivo; o sistema oscila várias vezes com amplitude caindo exponencialmente.`,
            r`**Amortecimento crítico ($b = 2m\omega_0 = 2\sqrt{km}$):** retorna ao equilíbrio **o mais rápido possível sem oscilar**. É o ajuste ideal de amortecedores de carro e molas de porta.`,
            r`**Superamortecido ($b > 2m\omega_0 = 2\sqrt{km}$):** o freio é forte demais; volta devagar ao equilíbrio, sem oscilar.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** a **amplitude** decai como $e^{-\frac{b}{2m}t}$, mas como a energia é proporcional ao quadrado da amplitude ($E\propto A^2$), a **energia** decai com o **dobro** da taxa no expoente: $E(t)=E_0e^{-\frac{b}{m}t}$!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Regime, frequência amortecida e meia-amplitude",
          open: true,
          statement: r`Um oscilador tem $m=1\text{ kg}$, $k=100\text{ N/m}$ e $b=2\text{ kg/s}$. Classifique o regime, calcule $\omega'$ e ache o tempo necessário para a amplitude cair à metade.`,
          understand: r`Primeiro comparamos $b$ com $b_{crit}=2\sqrt{km}$ para saber o regime. Como será subamortecido, calculamos $\omega'$ e igualamos o envelope exponencial $e^{-bt/(2m)}$ a $\frac{1}{2}$.`,
          steps: [
            r`**Classifique o regime:** $\omega_0=\sqrt{\frac{k}{m}}=\sqrt{100}=10\text{ rad/s}$, então $b_{crit}=2m\omega_0=2\cdot1\cdot10=20\text{ kg/s}$. Como $b=2<20$, o sistema é **subamortecido**.`,
            r`**Calcule a frequência amortecida $\omega'$:** $$\frac{b}{2m}=\frac{2}{2\cdot1}=1\text{ s}^{-1} \implies \omega'=\sqrt{10^2-1^2}=\sqrt{99}\approx9{,}95\text{ rad/s}.$$`,
            r`**Ache o tempo para a amplitude cair à metade:** $$e^{-\frac{b}{2m}t}=\frac{1}{2} \implies e^{-t}=\frac{1}{2} \implies -t=\ln\left(\frac{1}{2}\right)=-\ln 2 \implies t=\ln 2\approx0{,}69\text{ s}.$$`,
          ],
          answer: r`Subamortecido; $\omega'\approx9{,}95\text{ rad/s}$; $t=\ln 2\approx0{,}69\text{ s}$`,
          takeaway: r`Com pouco amortecimento ($b \ll 2m\omega_0$), a frequência quase não muda ($\omega'\approx\omega_0$), mas a amplitude decai exponencialmente.`,
        },
        {
          type: "checkpoint",
          question: r`A energia mecânica de um oscilador subamortecido cai à metade em $4\text{ s}$. Em quanto tempo a sua **amplitude** cai à metade?`,
          options: [
            {
              label: r`$4\text{ s}$`,
              feedback: r`Cuidado! Energia vai com o quadrado da amplitude ($E\propto A^2$): quando a energia cai à metade, a amplitude caiu apenas para $1/\sqrt{2}\approx71\%$.`,
            },
            {
              label: r`$8\text{ s}$`,
              correct: true,
              feedback: r`Exato! Como $E\propto A^2$, a energia cai na taxa $b/m$ e a amplitude na metade dessa taxa ($b/2m$). Portanto, a amplitude leva o dobro do tempo ($8\text{ s}$) para cair pela metade.`,
            },
            {
              label: r`$2\text{ s}$`,
              feedback: r`A energia cai duas vezes mais rápido que a amplitude, e não o contrário.`,
            },
          ],
        },
      ],
    },
    {
      id: "forcadas",
      title: "Oscilações forçadas e ressonância",
      blocks: [
        {
          type: "text",
          text: r`Até aqui o oscilador estava sozinho após o empurrão inicial. Agora imagine aplicar uma força externa periódica $F(t)=F_0\cos(\omega t)$ (como empurrar uma criança no balanço com frequência $\omega$). No começo existe um período transitório misturando a frequência natural e a da força, mas o amortecimento apaga o transiente e, no regime permanente, o sistema oscila **exatamente na frequência $\omega$ da força externa**.`,
        },
        {
          type: "intuition",
          title: "Por que a amplitude explode perto de ω₀?",
          text: r`Se você empurra um balanço fora de ritmo, metade do tempo atrapalha o movimento. Mas quando a frequência da força externa $\omega$ coincide com a frequência natural $\omega_0=\sqrt{k/m}$ do sistema, cada empurrão chega na hora exata em que o corpo está se movendo a favor da força. O trabalho positivo se acumula ciclo após ciclo, levando a amplitude ao seu máximo: é a **ressonância**.`,
        },
        {
          type: "formula",
          title: "Oscilação forçada e amplitude estacionária",
          text: r`$$m\ddot x+b\dot x+kx=F_0\cos(\omega t) \quad\Longrightarrow\quad A(\omega)=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+(b\omega/m)^2}}$$ Na ressonância ($\omega\approx\omega_0$), o primeiro termo do denominador zera e a amplitude atinge $A_{\text{res}}\approx\dfrac{F_0}{b\omega_0}$.`,
        },
        {
          type: "list",
          items: [
            r`**Longe da ressonância ($|\omega-\omega_0|$ grande):** o termo $(\omega_0^2-\omega^2)^2$ domina o denominador, e o amortecimento $b$ quase não faz diferença.`,
            r`**Na ressonância ($\omega=\omega_0$):** $(\omega_0^2-\omega^2)=0$, então **apenas o amortecimento $b$** impede a amplitude de crescer indefinidamente.`,
            r`**$Q$ alto (pouco amortecimento):** pico de ressonância muito alto e estreito, com largura $\Delta\omega\approx\frac{\omega_0}{Q}$ (como uma taça de cristal afinada numa nota específica).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Comparando a amplitude na ressonância e fora dela",
          open: true,
          statement: r`Um sistema com $m=1\text{ kg}$, $k=100\text{ N/m}$ e $b=0{,}5\text{ kg/s}$ é empurrado por uma força de amplitude $F_0=2\text{ N}$. Calcule a amplitude estacionária para $\omega=10\text{ rad/s}$ (na ressonância) e para $\omega=5\text{ rad/s}$ (fora da ressonância).`,
          understand: r`A frequência natural é $\omega_0=\sqrt{k/m}=10\text{ rad/s}$. Vamos aplicar a fórmula de $A(\omega)$ nos dois casos para ver o tamanho do efeito da ressonância.`,
          steps: [
            r`**Na ressonância ($\omega=\omega_0=10\text{ rad/s}$):** o termo $\omega_0^2-\omega^2$ zera, restando apenas $b\omega_0/m$ na raiz: $$A=\frac{F_0/m}{b\omega_0/m}=\frac{F_0}{b\omega_0}=\frac{2}{0{,}5\cdot10}=0{,}40\text{ m}.$$`,
            r`**Fora da ressonância ($\omega=5\text{ rad/s}$):** calculamos os dois termos dentro da raiz: $\omega_0^2-\omega^2=100-25=75$ e $\frac{b\omega}{m}=0{,}5\cdot5=2{,}5$. Logo: $$A=\frac{2/1}{\sqrt{75^2+2{,}5^2}}\approx\frac{2}{75{,}04}\approx0{,}027\text{ m}.$$`,
          ],
          answer: r`$A=40\text{ cm}$ na ressonância vs. $A\approx2{,}7\text{ cm}$ em $\omega=5\text{ rad/s}$`,
          takeaway: r`A mesma força de $2\text{ N}$ gerou uma oscilação $15$ vezes maior só por estar sintonizada em $\omega_0$.`,
        },
        {
          type: "checkpoint",
          question: r`Para um sistema massa-mola com $m=2\text{ kg}$ e $k=50\text{ N/m}$, qual deve ser a constante de amortecimento $b$ para obter **amortecimento crítico**?`,
          options: [
            {
              label: r`$10\text{ kg/s}$`,
              feedback: r`Você calculou $\sqrt{km}=10$, mas esqueceu do fator $2$ na condição crítica $b_{crit}=2m\omega_0=2\sqrt{km}$.`,
            },
            {
              label: r`$20\text{ kg/s}$`,
              correct: true,
              feedback: r`Correto! $\omega_0=\sqrt{k/m}=\sqrt{50/2}=5\text{ rad/s}$, logo $b_{crit}=2m\omega_0=2\cdot2\cdot5=20\text{ kg/s}$ (ou $2\sqrt{50\cdot2}=20$).`,
            },
            {
              label: r`$100\text{ kg/s}$`,
              feedback: r`Multiplique $k$ por $m$ antes de tirar a raiz quadrada ($b_{crit}=2\sqrt{km}$), e não $2km$.`,
            },
          ],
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
          text: r`Pense na "ola" de um estádio de futebol: a onda dá a volta na arquibancada inteira, mas nenhum torcedor sai correndo pelo estádio — cada pessoa apenas levanta e senta no seu lugar. Uma **onda** é uma perturbação que se propaga transportando **energia e momento**, mas **sem transportar matéria**: cada pedaço do meio apenas oscila em torno da sua posição de equilíbrio.`,
        },
        {
          type: "compare",
          title: "Classificação quanto à direção de vibração",
          left: {
            label: "Ondas transversais",
            tone: "good",
            items: [
              r`O meio vibra **perpendicularmente** à direção em que a onda viaja.`,
              r`Exemplos: onda numa corda esticada, "ola" no estádio, ondas eletromagnéticas (luz).`,
              r`Formam cristas e vales visíveis.`,
            ],
          },
          right: {
            label: "Ondas longitudinais",
            tone: "neutral",
            items: [
              r`O meio vibra **na mesma direção** (paralela) em que a onda viaja.`,
              r`Exemplos: som no ar, pulsos de empurrão numa mola helicoidal.`,
              r`Formam regiões alternadas de compressão e rarefação.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Mecânicas vs. Eletromagnéticas:** ondas mecânicas (som, corda, água) precisam de um meio material para existir; ondas eletromagnéticas (luz, rádio, raio X) viajam até no vácuo.`,
            r`**Quem manda em quê:** a **frequência $f$** é imposta pela fonte que vibra; a **velocidade $v$** depende apenas das propriedades do meio.`,
          ],
        },
        {
          type: "warning",
          text: r`Quando uma onda atravessa a fronteira para outro meio (por exemplo, o som passando do ar para a água), a **frequência $f$ permanece a mesma**, pois cada crista que chega gera uma crista do outro lado. Como $v$ muda, o comprimento de onda $\lambda=v/f$ ajusta-se junto com $v$.`,
        },
        {
          type: "checkpoint",
          question: r`Uma onda sonora de $500\text{ Hz}$ passa do ar ($v=340\text{ m/s}$) para a água ($v=1480\text{ m/s}$). O que acontece com sua frequência $f$ e com seu comprimento de onda $\lambda$?`,
          options: [
            {
              label: r`A frequência aumenta e o comprimento de onda fica igual`,
              feedback: r`Ao contrário: a frequência é fixada pela fonte e não muda ao trocar de meio; quem muda acompanhando $v$ é $\lambda=v/f$.`,
            },
            {
              label: r`A frequência continua $500\text{ Hz}$ e $\lambda$ aumenta`,
              correct: true,
              feedback: r`Isso! $f$ fica fixa em $500\text{ Hz}$ (ditada pela fonte). Como a velocidade sobe de $340$ para $1480\text{ m/s}$, $\lambda=v/f$ aumenta na mesma proporção (de $0{,}68\text{ m}$ para $2{,}96\text{ m}$).`,
            },
            {
              label: r`Ambos aumentam na mesma proporção`,
              feedback: r`Em $v=\lambda f$, se $v$ cresce e $f$ é constante pela continuidade na fronteira, apenas $\lambda$ cresce.`,
            },
          ],
        },
      ],
    },
    {
      id: "harmonica",
      title: "Onda harmônica",
      blocks: [
        {
          type: "text",
          text: r`Quando a fonte oscila em MHS, ela produz uma onda senoidal contínua chamada **onda harmônica**. Como a altura $y$ muda tanto ao longo da corda ($x$) quanto ao passar dos segundos ($t$), precisamos de uma função das duas variáveis: $y(x,t)$.`,
        },
        {
          type: "intuition",
          title: "Foto no espaço (λ) vs. Vídeo no tempo (T)",
          text: r`Para não confundir $\lambda$ e $T$, pense em duas maneiras de observar a onda: se você tirar uma **foto** (congelando $t$), vê ondas repetidas no espaço, separadas pelo **comprimento de onda $\lambda$**. Se você gravar um **vídeo** olhando para um único ponto $x$ fixo, vê esse ponto fazendo um MHS no tempo, levando um **período $T$** por ciclo. Em um período $T$, a onda anda exatamente a distância $\lambda$, logo $v=\frac{\lambda}{T}=\lambda f$.`,
        },
        {
          type: "formula",
          title: "Função de onda harmônica",
          text: r`$$y(x,t)=A\sin(kx-\omega t+\phi),\qquad k=\frac{2\pi}{\lambda},\qquad \omega=2\pi f=\frac{2\pi}{T},\qquad v=\lambda f=\frac{\omega}{k}$$`,
        },
        {
          type: "recipe",
          title: "Como ler qualquer equação de onda sem errar",
          steps: [
            r`**Amplitude $A$:** é o número positivo multiplicando o seno (atenção à unidade: cm ou m).`,
            r`**Número de onda $k$ e $\lambda$:** $k$ é o coeficiente de $x$; ache $\lambda=\dfrac{2\pi}{k}$.`,
            r`**Frequência angular $\omega$ e $f$:** $|\omega|$ é o coeficiente de $t$; ache $f=\dfrac{\omega}{2\pi}$.`,
            r`**Velocidade da onda:** divida o coeficiente de $t$ pelo de $x$, $v=\dfrac{\omega}{k}$.`,
            r`**Sentido de propagação:** se $kx$ e $\omega t$ têm **sinais opostos** ($kx-\omega t$), vai para **$+x$**; se têm **sinais iguais** ($kx+\omega t$), vai para **$-x$**.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** não confunda a velocidade com que a **onda** viaja pela corda ($v=\omega/k$) com a velocidade com que um **ponto da corda** sobe e desce ($v_y=\frac{\partial y}{\partial t}$, cujo valor máximo é $v_{y,\max}=A\omega$). São movimentos em direções diferentes e com valores bem diferentes!`,
        },
        {
          type: "example",
          title: "Exemplo guiado — Extraindo tudo da função de onda",
          open: true,
          statement: r`Uma onda transversal numa corda é descrita por $y(x,t)=0{,}02\sin(4x-20t)$ (em unidades do SI). Determine a amplitude, o comprimento de onda, a frequência, a velocidade, o sentido de propagação e a velocidade transversal máxima de um ponto da corda.`,
          understand: r`Vamos comparar a equação dada com a forma padrão $y(x,t)=A\sin(kx-\omega t+\phi)$ para identificar $A$, $k$ e $\omega$, e a partir deles calcular todas as grandezas pedidas.`,
          steps: [
            r`**Identifique $A$, $k$ e $\omega$:** comparando $0{,}02\sin(4x-20t)$ com $A\sin(kx-\omega t)$, temos $A=0{,}02\text{ m}$ ($2\text{ cm}$), $k=4\text{ rad/m}$ e $\omega=20\text{ rad/s}$.`,
            r`**Calcule $\lambda$ e $f$:** $$\lambda=\frac{2\pi}{k}=\frac{2\pi}{4}=\frac{\pi}{2}\approx1{,}57\text{ m},\qquad f=\frac{\omega}{2\pi}=\frac{20}{2\pi}\approx3{,}18\text{ Hz}.$$`,
            r`**Ache a velocidade e o sentido da onda:** $$v=\frac{\omega}{k}=\frac{20}{4}=5\text{ m/s}.$$ Como $4x$ e $-20t$ têm **sinais opostos**, para manter a fase $4x-20t$ constante quando $t$ aumenta, $x$ precisa aumentar: a onda vai no sentido **$+x$**.`,
            r`**Calcule a velocidade transversal máxima de um ponto:** $$v_{y,\max}=A\omega=0{,}02\cdot20=0{,}4\text{ m/s}.$$`,
          ],
          answer: r`$A=2\text{ cm}$, $\lambda\approx1{,}57\text{ m}$, $f\approx3{,}18\text{ Hz}$, $v=5\text{ m/s}$ para $+x$ e $v_{y,\max}=0{,}4\text{ m/s}$`,
          pitfalls: [
            r`Achar que a velocidade de um ponto da corda é $5\text{ m/s}$: $5\text{ m/s}$ é a velocidade da onda viajando ao longo do eixo $x$, enquanto os pontos da corda oscilam no eixo $y$ no máximo a $0{,}4\text{ m/s}$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`A onda $y(x,t)=0{,}05\sin(2\pi x+10\pi t)$ (no SI) propaga-se com qual velocidade e em qual sentido?`,
          options: [
            {
              label: r`$5\text{ m/s}$ para $+x$`,
              feedback: r`O módulo da velocidade está certo ($\omega/k = 10\pi/(2\pi)=5\text{ m/s}$), mas observe o sinal entre $2\pi x$ e $10\pi t$: ambos são positivos!`,
            },
            {
              label: r`$5\text{ m/s}$ para $-x$`,
              correct: true,
              feedback: r`Perfeito! $v=\frac{\omega}{k}=\frac{10\pi}{2\pi}=5\text{ m/s}$, e como $2\pi x$ e $10\pi t$ têm o mesmo sinal ($+$), quando $t$ cresce, $x$ precisa diminuir para manter a fase constante: anda para $-x$.`,
            },
            {
              label: r`$0{,}2\text{ m/s}$ para $-x$`,
              feedback: r`Você dividiu $k/\omega$ em vez de $\omega/k$: lembre que $v=\lambda f = \frac{2\pi}{k}\cdot\frac{\omega}{2\pi} = \frac{\omega}{k}$.`,
            },
          ],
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
          text: r`Por que um pulso corre rápido numa corda de violão fina e bem esticada, mas anda devagar numa corda grossa e frouxa? Como em toda onda mecânica, a velocidade nasce do equilíbrio entre o **agente restaurador** (a tração $T$, que puxa cada pedaço de volta à reta) e a **inércia do meio** (a densidade linear de massa $\mu=m/L$, que resiste à aceleração).`,
        },
        {
          type: "formula",
          title: "Velocidade de propagação na corda",
          text: r`$$v=\sqrt{\frac{T}{\mu}},\qquad \mu=\frac{m}{L}$$ Corda mais esticada ($T$ maior) transmite o pulso mais depressa; corda mais pesada por metro ($\mu$ maior) transmite mais devagar.`,
        },
        {
          type: "warning",
          text: r`Atenção dupla para não tropeçar nas contas: $\mu$ é a massa **por metro** ($\text{kg/m}$), não a massa total — passe gramas para quilogramas e divida pelo comprimento $L$. E aqui $T$ representa a **força de tração** (em Newtons), não o período!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Calculando a velocidade na corda",
          open: true,
          statement: r`Uma corda homogênea de $2{,}0\text{ m}$ de comprimento e $10\text{ g}$ de massa é mantida sob tração de $50\text{ N}$. Qual é a velocidade de propagação de um pulso nessa corda?`,
          understand: r`Precisamos primeiro converter a massa para kg e achar a densidade linear $\mu=m/L$, para só então aplicar $v=\sqrt{T/\mu}$.`,
          steps: [
            r`**Converta a massa e calcule $\mu$:** $m=10\text{ g}=0{,}010\text{ kg}$, logo $$\mu=\frac{m}{L}=\frac{0{,}010}{2{,}0}=0{,}005\text{ kg/m}=5\times10^{-3}\text{ kg/m}.$$`,
            r`**Calcule a velocidade $v$:** $$v=\sqrt{\frac{T}{\mu}}=\sqrt{\frac{50}{0{,}005}}=\sqrt{10\,000}=100\text{ m/s}.$$`,
          ],
          answer: r`$100\text{ m/s}$`,
          pitfalls: [
            r`Colocar $m=10\text{ g}$ direto no lugar de $\mu$ (esquecendo tanto de dividir por $L$ quanto de converter g para kg).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Se aumentarmos a tração em uma corda de $T$ para $4T$ (mantendo a mesma corda), o que acontece com a velocidade das ondas nela?`,
          options: [
            {
              label: r`Quadruplica ($4v$)`,
              feedback: r`Quase: a tração quadruplicou, mas $T$ está dentro da raiz quadrada em $v=\sqrt{T/\mu}$.`,
            },
            {
              label: r`Dobra ($2v$)`,
              correct: true,
              feedback: r`Exato! Como $v\propto\sqrt{T}$, multiplicar a tração por $4$ multiplica a velocidade por $\sqrt{4}=2$.`,
            },
            {
              label: r`Cai pela metade ($v/2$)`,
              feedback: r`Corda mais esticada puxa os elementos de volta com mais força, portanto a onda fica mais rápida, e não mais lenta.`,
            },
          ],
        },
      ],
    },
    {
      id: "reflexao",
      title: "Reflexão e transmissão",
      blocks: [
        {
          type: "text",
          text: r`Quando um pulso chega ao fim da corda ou encontra a emenda com outra corda diferente, ele sofre reflexão. Para saber se o pulso volta **invertido** (de cabeça para baixo) ou **sem inverter**, pense na 3ª Lei de Newton atuando na ponta.`,
        },
        {
          type: "compare",
          title: "Extremidade fixa vs. Extremidade livre",
          left: {
            label: "Ponta fixa (parede)",
            tone: "neutral",
            items: [
              r`A crista chega tentando puxar a parede para cima.`,
              r`A parede não se move e reage puxando a corda **para baixo**.`,
              r`O pulso volta **invertido** (defasado de $\pi$ rad).`,
            ],
          },
          right: {
            label: "Ponta livre (anel sem atrito)",
            tone: "good",
            items: [
              r`Nada segura a ponta: o anel sobe livremente além da altura do pulso.`,
              r`Ao puxar a corda junto para cima, gera um novo pulso do mesmo lado.`,
              r`O pulso volta **sem inverter** (em fase).`,
            ],
          },
        },
        {
          type: "text",
          text: r`Na emenda de duas cordas, tudo funciona pela mesma intuição: se o pulso passa de uma corda leve para uma **mais densa** (onde a onda anda mais devagar, $v_2<v_1$), a corda pesada oferece resistência parecida com uma parede, então o pulso **refletido inverte**. Se passa para uma corda **menos densa** ($v_2>v_1$), a ponta cede fácil como um anel livre e o refletido **não inverte**. Já o pulso **transmitido nunca inverte**.`,
        },
        {
          type: "formula",
          title: "Amplitudes refletida e transmitida na junção",
          text: r`$$\frac{A_r}{A_i}=\frac{v_2-v_1}{v_2+v_1},\qquad \frac{A_t}{A_i}=\frac{2v_2}{v_1+v_2}$$ Se $A_r$ der negativo ($v_2<v_1$), o pulso refletido volta invertido. Note que $A_t$ é sempre positivo.`,
        },
        {
          type: "checkpoint",
          question: r`Um pulso de crista (para cima) viaja numa corda fina e atinge a emenda com uma corda bem mais grossa, sob mesma tração. Como ficam os pulsos refletido e transmitido?`,
          options: [
            {
              label: r`Refletido invertido (vale) e transmitido sem inverter (crista)`,
              correct: true,
              feedback: r`Isso! A corda grossa tem $\mu_2 > \mu_1$, logo $v_2 < v_1$: ela funciona como um obstáculo mais rígido e inverte o pulso refletido. Já o pulso transmitido nunca inverte.`,
            },
            {
              label: r`Ambos voltam/seguem sem inverter`,
              feedback: r`Isso aconteceria se o pulso fosse da corda grossa para a fina ($v_2 > v_1$), onde a corda fina oferece menos resistência.`,
            },
            {
              label: r`Refletido sem inverter e transmitido invertido`,
              feedback: r`Inverteu a regra: o pulso transmitido **nunca** sofre inversão de fase na junção.`,
            },
          ],
        },
      ],
    },
    {
      id: "energia",
      title: "Energia transportada",
      blocks: [
        {
          type: "text",
          text: r`Para manter uma onda harmônica viajando continuamente, a fonte gasta energia o tempo todo. Pense em cada pedacinho da corda de massa $dm=\mu\,dx$: ele faz um MHS de amplitude $A$ e frequência angular $\omega$, cuja energia total é $dE=\frac{1}{2}(\mu\,dx)\omega^2A^2$. Como a onda avança a uma taxa $\frac{dx}{dt}=v$, a taxa média de entrega de energia (a potência média $\bar P=\frac{dE}{dt}$) sai multiplicando por $v$.`,
        },
        {
          type: "formula",
          title: "Potência média transportada pela onda",
          text: r`$$\bar P=\frac{1}{2}\mu v\omega^2A^2$$ A potência cresce com o quadrado da amplitude ($A^2$) e com o quadrado da frequência ($\omega^2$).`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Potência média numa corda",
          open: true,
          statement: r`Uma corda de densidade linear $\mu=0{,}05\text{ kg/m}$ transporta uma onda harmônica com velocidade $v=40\text{ m/s}$, frequência $f=60\text{ Hz}$ e amplitude $A=6\text{ mm}$. Calcule a potência média transportada.`,
          understand: r`A fórmula da potência pede $\omega$ (em rad/s) e $A$ (em metros). Vamos converter os dados para o SI antes de substituir em $\bar P=\frac{1}{2}\mu v\omega^2A^2$.`,
          steps: [
            r`**Converta $f$ para $\omega$ e $A$ para metros:** $$\omega=2\pi f=2\pi\cdot60=120\pi\approx377\text{ rad/s},\qquad A=6\text{ mm}=0{,}006\text{ m}.$$`,
            r`**Substitua na fórmula da potência:** $$\bar P=\frac{1}{2}\cdot0{,}05\cdot40\cdot(377)^2\cdot(0{,}006)^2=1\cdot142\,129\cdot3{,}6\times10^{-5}\approx5{,}1\text{ W}.$$`,
          ],
          answer: r`$\bar P\approx5{,}1\text{ W}$`,
          takeaway: r`Na potência de onda, sempre converta $f$ em $\omega=2\pi f$ e $A$ em metros — um erro de milímetro vira fator $10^6$ por causa de $A^2$!`,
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
          text: r`Quando duas bolas de bilhar se encontram, elas colidem e mudam de trajetória. Com ondas é diferente: pelo **Princípio da Superposição**, quando duas ondas passam pela mesma região do meio ao mesmo tempo, o deslocamento resultante é simplesmente a **soma** dos deslocamentos individuais ($y=y_1+y_2$). Depois que se cruzam, cada onda segue viagem como se nunca tivesse encontrado a outra.`,
        },
        {
          type: "intuition",
          title: "Do reforço total ao cancelamento",
          text: r`Se duas ondas iguais chegam **em fase** ($\phi=0$, crista sobre crista), as alturas somam e formam uma onda com o dobro da amplitude (**interferência construtiva**). Se chegam em **oposição de fase** ($\phi=\pi$, crista sobre vale), elas se cancelam exatamente (**interferência destrutiva**). Para defasagens intermediárias, a amplitude resultante fica entre $0$ e $2A$.`,
        },
        {
          type: "formula",
          title: "Soma de duas ondas iguais defasadas de φ",
          text: r`$$y(x,t)=A\sin(kx-\omega t)+A\sin(kx-\omega t+\phi)=\left[2A\cos\frac{\phi}{2}\right]\sin\left(kx-\omega t+\frac{\phi}{2}\right)$$ $\phi=0 \implies$ construtiva (amplitude $2A$). $\phi=\pi \implies$ destrutiva (amplitude $0$).`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "na interferência destrutiva, a energia das ondas desaparece?" **Não!** A energia nunca some; ela apenas é **redistribuída**. Nos pontos de interferência destrutiva a energia é zero, mas nos pontos de interferência construtiva a amplitude é $2A$, logo a energia é $4$ vezes maior que a de uma onda só — na média espacial, a energia total se conserva.`,
        },
        {
          type: "checkpoint",
          question: r`Duas ondas idênticas de amplitude $A=3\text{ mm}$, mesma frequência e mesmo sentido, sobrepõem-se com defasagem $\phi=\frac{\pi}{2}$. Qual é a amplitude resultante?`,
          options: [
            {
              label: r`$6\text{ mm}$`,
              feedback: r`$6\text{ mm}$ ($2A$) só ocorre quando $\phi=0$ (totalmente em fase).`,
            },
            {
              label: r`$3\sqrt{2}\approx4{,}2\text{ mm}$`,
              correct: true,
              feedback: r`Exato! Pela fórmula da amplitude resultante: $A_{res}=2A\left|\cos\frac{\phi}{2}\right|=2\cdot3\cdot\cos\frac{\pi}{4}=6\cdot\frac{\sqrt{2}}{2}=3\sqrt{2}\text{ mm}$.`,
            },
            {
              label: r`$0\text{ mm}$`,
              feedback: r`O cancelamento total ocorre apenas quando $\phi=\pi$ (oposição de fase).`,
            },
          ],
        },
      ],
    },
    {
      id: "estacionarias",
      title: "Ondas estacionárias e modos normais",
      blocks: [
        {
          type: "text",
          text: r`Em uma corda presa nas duas pontas (como num violão ou piano), uma onda vai até a extremidade fixa, reflete invertida, volta e se soma com a onda que continua indo. Pela identidade trigonométrica $\sin(kx-\omega t)+\sin(kx+\omega t)=2\sin(kx)\cos(\omega t)$, a onda resultante não viaja para lado nenhum: ela forma uma **onda estacionária**, em que a corda apenas vibra no lugar.`,
        },
        {
          type: "formula",
          title: "Equação da onda estacionária",
          text: r`$$y(x,t)=2A\sin(kx)\cos(\omega t)$$ Pontos onde $\sin(kx)=0$ nunca saem do lugar (**nós**); pontos onde $|\sin(kx)|=1$ vibram com amplitude máxima (**ventres**). A distância entre dois nós vizinhos é sempre $\dfrac{\lambda}{2}$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Três primeiros modos normais de uma corda fixa nas extremidades x=0 e x=1: n=1 (1 ventre), n=2 (2 ventres) e n=3 (3 ventres).",
            caption: "Cada modo normal n encaixa exatamente n 'barrigas' (meios comprimentos de onda) entre as duas pontas fixas.",
            x: [0, 1],
            y: [-1.15, 1.15],
            curves: [
              { f: (x) => Math.sin(Math.PI * x), label: "n = 1 (fundamental, 1 ventre)", color: 1 },
              { f: (x) => Math.sin(2 * Math.PI * x), label: "n = 2 (2º harmônico, 2 ventres)", color: 2, dashed: true },
              { f: (x) => Math.sin(3 * Math.PI * x), label: "n = 3 (3º harmônico, 3 ventres)", color: 3 },
            ],
          },
        },
        {
          type: "text",
          text: r`Como as duas pontas ($x=0$ e $x=L$) estão presas, ambas precisam ser **nós** da onda estacionária. Isso significa que na corda inteira precisa caber um número inteiro $n$ de "barrigas" de tamanho $\lambda/2$: $L = n\frac{\lambda_n}{2}$. Só essas frequências especiais sobrevivem na corda — são os **modos normais** ou **harmônicos**.`,
        },
        {
          type: "formula",
          title: "Modos normais de uma corda fixa nas duas pontas",
          text: r`$$\lambda_n=\frac{2L}{n},\qquad f_n=n\frac{v}{2L}=\frac{n}{2L}\sqrt{\frac{T}{\mu}},\qquad n=1,2,3,\dots$$ $f_1=\dfrac{v}{2L}$ é a **frequência fundamental** (1º harmônico); as demais são múltiplos inteiros dela ($f_n=nf_1$).`,
        },
        {
          type: "list",
          items: [
            r`**Regra visual para contar:** o número do harmônico $n$ é igual ao **número de ventres** ("barrigas"). Contando as duas pontas presas, existem **$n+1$ nós**.`,
            r`**Atalho de prova para descobrir $f_1$:** como $f_n=nf_1$, dois harmônicos consecutivos diferem sempre da fundamental: $f_{n+1}-f_n=f_1$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado — Afinando uma corda de violão",
          open: true,
          statement: r`Uma corda de violão de comprimento $L=0{,}65\text{ m}$ e densidade linear $\mu=0{,}5\text{ g/m}$ está esticada com tração $T=80\text{ N}$. Calcule a frequência fundamental $f_1$ e a frequência do $3^\circ$ harmônico.`,
          understand: r`Primeiro convertemos $\mu$ para $\text{kg/m}$ e achamos a velocidade $v=\sqrt{T/\mu}$. Depois aplicamos $f_1=\frac{v}{2L}$ para o modo fundamental e multiplicamos por $3$ para o $3^\circ$ harmônico.`,
          steps: [
            r`**Converta $\mu$ e calcule $v$:** $\mu=0{,}5\text{ g/m}=5\times10^{-4}\text{ kg/m}$, então $$v=\sqrt{\frac{T}{\mu}}=\sqrt{\frac{80}{5\times10^{-4}}}=\sqrt{160\,000}=400\text{ m/s}.$$`,
            r`**Calcule a frequência fundamental ($n=1$):** $$f_1=\frac{v}{2L}=\frac{400}{2\cdot0{,}65}=\frac{400}{1{,}3}\approx308\text{ Hz}.$$`,
            r`**Calcule o $3^\circ$ harmônico ($n=3$):** $$f_3=3f_1=3\cdot307{,}7\approx923\text{ Hz}.$$`,
          ],
          answer: r`$f_1\approx308\text{ Hz}$ e $f_3\approx923\text{ Hz}$`,
          pitfalls: [
            r`Esquecer o fator $2$ em $\lambda_1=2L$ e calcular $v/L$ em vez de $v/(2L)$: no modo fundamental, a corda inteira é apenas **meio** comprimento de onda.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Medindo as ressonâncias de uma corda presa nas duas pontas, um estudante encontra dois harmônicos consecutivos em $420\text{ Hz}$ e $490\text{ Hz}$. Qual é a frequência fundamental $f_1$ dessa corda?`,
          options: [
            {
              label: r`$70\text{ Hz}$`,
              correct: true,
              feedback: r`Exato! Como $f_n=nf_1$ e $f_{n+1}=(n+1)f_1$, a diferença entre dois harmônicos vizinhos é sempre $f_1=490-420=70\text{ Hz}$ (e de fato $420=6\cdot70$ e $490=7\cdot70$).`,
            },
            {
              label: r`$35\text{ Hz}$`,
              feedback: r`$35\text{ Hz}$ seria a metade da diferença (regra de tubo fechado, que só tem harmônicos ímpares). Na corda presa nas duas pontas existem todos os harmônicos inteiros!`,
            },
            {
              label: r`$210\text{ Hz}$`,
              feedback: r`$210\text{ Hz}$ divide $420\text{ Hz}$, mas não divide $490\text{ Hz}$ — toda frequência da corda precisa ser múltiplo inteiro de $f_1$.`,
            },
          ],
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
          text: r`O som é uma onda mecânica **longitudinal** de pressão: quando a membrana de um alto-falante avança, comprime o ar à frente; quando recua, cria uma rarefação. Essa alternância de pressões se propaga empurrando camada após camada do meio até atingir o tímpano.`,
        },
        {
          type: "intuition",
          title: "Por que o som corre mais rápido no aço do que no ar?",
          text: r`Como vimos na corda ($v=\sqrt{T/\mu}$), toda onda mecânica tem velocidade dada por $\sqrt{\text{rigidez}/\text{inércia}}$. Aqui, a "rigidez" do meio é o módulo de compressibilidade $B$ (o quanto o meio resiste a ser comprimido) e a "inércia" é a densidade $\rho$. Sólidos e líquidos são muito mais difíceis de comprimir do que gases, por isso o som anda cerca de $4$ vezes mais rápido na água e $15$ vezes mais rápido no aço do que no ar.`,
        },
        {
          type: "formula",
          title: "Velocidade do som em fluidos e gases",
          text: r`$$v=\sqrt{\frac{B}{\rho}},\qquad v_{\text{gás}}=\sqrt{\frac{\gamma R T}{M}}$$ Valores típicos: no ar a $20^\circ\text{C}$, $v\approx343\text{ m/s}$; na água, $\approx1480\text{ m/s}$; no aço, $\approx5000\text{ m/s}$.`,
        },
        {
          type: "warning",
          text: r`Na fórmula para gases ($v\propto\sqrt{T}$), a temperatura $T$ é **sempre a temperatura absoluta em Kelvin** ($T_{\text{K}}=T_{^\circ\text{C}}+273{,}15$), e nunca em graus Celsius.`,
        },
      ],
    },
    {
      id: "intensidade",
      title: "Intensidade e decibéis",
      blocks: [
        {
          type: "text",
          text: r`A **intensidade sonora $I$** mede quanta potência (em Watts) atravessa cada metro quadrado perpendicular à propagação ($I$ em $\text{W/m}^2$). Como o ouvido humano enxerga uma faixa absurda de intensidades — do sussurro quase inaudível em $I_0=10^{-12}\text{ W/m}^2$ até o limiar da dor em $1\text{ W/m}^2$ — e percebe o volume numa escala logarítmica, usamos o **nível sonoro $\beta$** em **decibéis (dB)**.`,
        },
        {
          type: "formula",
          title: "Intensidade, amplitude de pressão e decibéis",
          text: r`$$I=\frac{P}{4\pi r^2},\qquad I=\frac{p_{\max}^2}{2\rho v},\qquad \beta=10\log_{10}\!\left(\frac{I}{I_0}\right)\quad (I_0=10^{-12}\text{ W/m}^2)$$ A primeira vale para fonte pontual sem obstáculos (a potência $P$ se espalha na área $4\pi r^2$ de uma esfera).`,
        },
        {
          type: "list",
          items: [
            r`**Regra dos $+10\text{ dB}$:** multiplicar a intensidade $I$ por $10$ **soma $10\text{ dB}$** ($\times 100$ soma $20\text{ dB}$; $\times 1000$ soma $30\text{ dB}$).`,
            r`**Regra dos $+3\text{ dB}$:** dobrar a intensidade $I$ soma $10\log_{10}2\approx 3\text{ dB}$.`,
            r`**Distância de fonte pontual ($I\propto 1/r^2$):** dobrar a distância $r$ divide $I$ por $4$ ($\approx -6\text{ dB}$); multiplicar $r$ por $10$ divide $I$ por $100$ ($-20\text{ dB}$).`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "duas caixas de som de $60\text{ dB}$ ligadas juntas produzem $120\text{ dB}$?" **Não!** Decibéis não se somam diretamente. O que você soma são as **intensidades** ($I_{\text{total}}=I+I=2I$). Dobrar a intensidade aumenta o nível em apenas $10\log_{10}2\approx3\text{ dB}$, dando **$63\text{ dB}$**.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Da potência da fonte para dB",
          open: true,
          statement: r`Uma fonte sonora pontual emite $P=1{,}0\text{ W}$ igualmente em todas as direções. Calcule a intensidade $I$ e o nível sonoro $\beta$ a uma distância $r=10\text{ m}$.`,
          understand: r`Como a fonte é pontual e isotrópica, a potência $P$ se espalha pela superfície de uma esfera de raio $r=10\text{ m}$. Achamos $I$ primeiro e depois aplicamos a fórmula do decibel.`,
          steps: [
            r`**Calcule a intensidade a $r=10\text{ m}$:** $$I=\frac{P}{4\pi r^2}=\frac{1{,}0}{4\pi\cdot10^2}=\frac{1}{400\pi}\approx7{,}96\times10^{-4}\text{ W/m}^2.$$`,
            r`**Calcule a razão $I/I_0$:** $$\frac{I}{I_0}=\frac{7{,}96\times10^{-4}}{10^{-12}}=7{,}96\times10^8.$$`,
            r`**Aplique o logaritmo para achar $\beta$:** $$\beta=10\log_{10}(7{,}96\times10^8)=10\cdot(\log_{10}7{,}96+8)\approx10\cdot(0{,}90+8)=89\text{ dB}.$$`,
          ],
          answer: r`$I\approx7{,}96\times10^{-4}\text{ W/m}^2$ e $\beta\approx89\text{ dB}$`,
          takeaway: r`Separar a potência de $10$ dentro do log ($\log(a\cdot10^n)=n+\log a$) deixa a conta imediata mesmo sem calculadora.`,
        },
        {
          type: "checkpoint",
          question: r`Quantos violinos idênticos, cada um produzindo $70\text{ dB}$ no ouvido do ouvinte, precisam tocar juntos para elevar o nível sonoro para $80\text{ dB}$?`,
          options: [
            {
              label: r`$2$ violinos`,
              feedback: r`Dobrar a intensidade ($2$ violinos) aumenta o nível em apenas $+3\text{ dB}$, chegando a $73\text{ dB}$.`,
            },
            {
              label: r`$10$ violinos`,
              correct: true,
              feedback: r`Exato! Subir $10\text{ dB}$ (de $70$ para $80\text{ dB}$) exige multiplicar a intensidade por $10^1=10$, logo são necessários $10$ violinos.`,
            },
            {
              label: r`$100$ violinos`,
              feedback: r`$100$ violinos multiplicariam a intensidade por $100$, somando $+20\text{ dB}$ (chegando a $90\text{ dB}$).`,
            },
          ],
        },
      ],
    },
    {
      id: "interferencia",
      title: "Interferência de duas fontes",
      blocks: [
        {
          type: "text",
          text: r`A faixa audível humana vai de $20\text{ Hz}$ a $20\text{ kHz}$ (abaixo é infrassom; acima, ultrassom). Quando duas fontes ligadas **em fase** emitem a mesma nota, o tipo de interferência em um ponto depende só da **diferença de caminho** $\Delta r=|r_1-r_2|$ até o ouvinte: se uma onda anda um número inteiro de comprimentos de onda a mais que a outra, chegam juntas em crista; se anda meio comprimento de onda a mais, chegam em oposição.`,
        },
        {
          type: "formula",
          title: "Interferência por diferença de caminho (fontes em fase)",
          text: r`$$\text{Construtiva: }\Delta r=n\lambda,\qquad \text{Destrutiva: }\Delta r=\left(n+\frac{1}{2}\right)\lambda\qquad (n=0,1,2,\dots)$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Interferência de duas caixas de som",
          open: true,
          statement: r`Duas caixas de som ligadas em fase emitem um som puro de comprimento de onda $\lambda=1{,}0\text{ m}$. Um ouvinte está a $3{,}0\text{ m}$ de uma caixa e a $4{,}5\text{ m}$ da outra. Ele ouve interferência construtiva ou destrutiva?`,
          understand: r`Como as fontes estão em fase, basta calcular a diferença de caminho $\Delta r$ e dividir por $\lambda$ para ver se é inteiro ou semi-inteiro.`,
          steps: [
            r`**Calcule a diferença de caminho $\Delta r$:** $$\Delta r=|4{,}5-3{,}0|=1{,}5\text{ m}.$$`,
            r`**Compare $\Delta r$ com $\lambda=1{,}0\text{ m}$:** $$\frac{\Delta r}{\lambda}=\frac{1{,}5}{1{,}0}=1{,}5=\left(1+\frac{1}{2}\right).$$`,
          ],
          answer: r`Interferência **destrutiva** (o som fica mínimo)`,
          takeaway: r`Divida $\Delta r$ por $\lambda$: deu inteiro ($0,1,2\dots$)? Construtiva. Deu meio-inteiro ($0{,}5;1{,}5;2{,}5\dots$)? Destrutiva.`,
        },
        {
          type: "checkpoint",
          question: r`Ao se afastar de uma fonte sonora pontual em campo aberto de $r=10\text{ m}$ para $r=100\text{ m}$, quantos decibéis o nível sonoro cai?`,
          options: [
            {
              label: r`Cai $10\text{ dB}$`,
              feedback: r`A distância aumentou $10$ vezes, mas $I$ cai com o **quadrado** da distância ($I\propto 1/r^2$), logo $I$ cai $10^2=100$ vezes!`,
            },
            {
              label: r`Cai $20\text{ dB}$`,
              correct: true,
              feedback: r`Perfeito! Multiplicar $r$ por $10$ divide $I$ por $10^2=100$, e $\Delta\beta = 10\log_{10}(1/100) = -20\text{ dB}$.`,
            },
            {
              label: r`Cai $100\text{ dB}$`,
              feedback: r`$100$ é o fator pelo qual a **intensidade** cai, mas na escala logarítmica dB uma redução de $100$ vezes vale $10\log_{10}(1/100)=-20\text{ dB}$.`,
            },
          ],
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
          text: r`Uma flauta, um clarinete ou um tubo de órgão funcionam como uma "corda de ar": as ondas sonoras vão até a extremidade, refletem e formam ondas estacionárias dentro do tubo. O que define quais frequências cabem ali dentro é o comportamento do ar em cada ponta:`,
        },
        {
          type: "list",
          items: [
            r`**Ponta aberta:** o ar oscila livremente para fora e para dentro — é um **ventre de deslocamento** (e um nó de pressão, pois ali a pressão fica presa à atmosférica).`,
            r`**Ponta fechada:** o ar bate na parede rígida e não consegue se mover — é um **nó de deslocamento** (e um ventre de pressão).`,
          ],
        },
        {
          type: "formula",
          title: "Frequências de ressonância em tubos sonoros",
          text: r`$$\text{Aberto nas duas pontas: }f_n=n\frac{v}{2L}\ (n=1,2,3,\dots)\qquad\text{Fechado numa ponta: }f_n=n\frac{v}{4L}\ (n=1,3,5,\dots)$$`,
        },
        {
          type: "compare",
          title: "Tubo aberto vs. Tubo fechado numa ponta",
          left: {
            label: "Aberto–aberto (como a corda)",
            tone: "good",
            items: [
              r`Ventre nas duas pontas: $L=n\frac{\lambda_n}{2}$ com $n=1,2,3\dots$`,
              r`Possui **todos** os harmônicos ($f_1, 2f_1, 3f_1\dots$).`,
              r`Fundamental: $f_1=\dfrac{v}{2L}$.`,
              r`Ressonâncias vizinhas diferem de **$f_1$**.`,
            ],
          },
          right: {
            label: "Fechado–aberto",
            tone: "neutral",
            items: [
              r`Nó numa ponta e ventre na outra: só cabem quartos de onda **ímpares**, $L=n\frac{\lambda_n}{4}$ com $n=1,3,5\dots$`,
              r`Possui **apenas harmônicos ímpares** ($f_1, 3f_1, 5f_1\dots$).`,
              r`Fundamental: $f_1=\dfrac{v}{4L}$ (metade da do aberto = uma oitava abaixo).`,
              r`Ressonâncias vizinhas diferem de **$2f_1$**!`,
            ],
          },
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** no tubo fechado, $n$ pula de $2$ em $2$ ($1,3,5,\dots$), então a diferença entre duas ressonâncias consecutivas é **$2f_1$** (e não $f_1$). Esse é o truque padrão de prova para descobrir se um tubo desconhecido é aberto ou fechado!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Frequências de um tubo fechado",
          open: true,
          statement: r`Um tubo sonoro fechado em uma das pontas tem comprimento $L=0{,}50\text{ m}$ ($v_{\text{som}}=340\text{ m/s}$). Calcule suas três primeiras frequências de ressonância.`,
          understand: r`Como o tubo é fechado em uma ponta, só existem harmônicos ímpares ($n=1,3,5,\dots$) com fundamental $f_1=\frac{v}{4L}$.`,
          steps: [
            r`**Calcule a frequência fundamental ($n=1$):** $$f_1=\frac{v}{4L}=\frac{340}{4\cdot0{,}50}=\frac{340}{2{,}0}=170\text{ Hz}.$$`,
            r`**Gere as próximas usando apenas ímpares ($3f_1$ e $5f_1$):** $$f_3=3\cdot170=510\text{ Hz},\qquad f_5=5\cdot170=850\text{ Hz}.$$`,
          ],
          answer: r`$170\text{ Hz}$, $510\text{ Hz}$ e $850\text{ Hz}$`,
          pitfalls: [
            r`Responder $170$, $340$ e $510\text{ Hz}$: o $2^\circ$ harmônico ($340\text{ Hz}$) não existe num tubo fechado numa ponta!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`As duas ressonâncias consecutivas medidas num tubo desconhecido são $350\text{ Hz}$ e $450\text{ Hz}$. Esse tubo é aberto ou fechado, e qual é sua fundamental $f_1$?`,
          options: [
            {
              label: r`Aberto nas duas pontas, com $f_1=100\text{ Hz}$`,
              feedback: r`Se fosse aberto com $f_1=100\text{ Hz}$, todas as ressonâncias seriam múltiplos inteiros de $100\text{ Hz}$ — mas $350$ e $450$ não são múltiplos de $100$!`,
            },
            {
              label: r`Fechado numa ponta, com $f_1=50\text{ Hz}$`,
              correct: true,
              feedback: r`Exato! Num tubo fechado, vizinhas diferem de $2f_1 = 450-350 = 100\text{ Hz}$, logo $f_1=50\text{ Hz}$. Conferindo: $350=7\cdot50$ e $450=9\cdot50$, dois harmônicos ímpares seguidos!`,
            },
            {
              label: r`Fechado numa ponta, com $f_1=100\text{ Hz}$`,
              feedback: r`Num tubo fechado, a diferença $450-350=100\text{ Hz}$ vale $2f_1$, e não $f_1$.`,
            },
          ],
        },
      ],
    },
    {
      id: "batimentos",
      title: "Batimentos",
      blocks: [
        {
          type: "text",
          text: r`Quando duas ondas sonoras de frequências muito próximas ($f_1$ e $f_2$) soam juntas, elas vão lentamente saindo e entrando em fase: ora se somam em interferência construtiva (som forte), ora se cancelam em destrutiva (som fraco). O resultado que você escuta é uma nota média cujo volume pulsa ritmicamente — são os **batimentos**.`,
        },
        {
          type: "formula",
          title: "Frequência de batimento",
          text: r`$$f_{\text{bat}}=|f_1-f_2|$$ Se você ouvir $4$ pulsações de volume por segundo, a diferença entre as duas notas é de $4\text{ Hz}$.`,
        },
        {
          type: "intuition",
          title: "Como afinar um instrumento usando batimentos",
          text: r`Se uma corda de violão bate $3\text{ Hz}$ contra um diapasão de $440\text{ Hz}$, você sabe que a corda está em $437\text{ Hz}$ ou em $443\text{ Hz}$, mas o batimento sozinho não diz o sinal. O truque é **apertar um pouco a corda** (o que aumenta sua frequência): se o batimento diminuir ou sumir, ela estava abaixo ($437\text{ Hz}$) e subiu rumo a $440\text{ Hz}$; se o batimento ficar mais rápido, ela já estava acima ($443\text{ Hz}$) e se afastou ainda mais!`,
        },
        {
          type: "checkpoint",
          question: r`Uma corda de violão produz $4$ batimentos por segundo quando tocada com um diapasão de $440\text{ Hz}$. Ao apertar levemente a tarraxa (aumentando a frequência da corda), o batimento cai para $2\text{ Hz}$. Qual era a frequência inicial da corda?`,
          options: [
            {
              label: r`$436\text{ Hz}$`,
              correct: true,
              feedback: r`Perfeito! Com $4\text{ Hz}$ de batimento, as opções eram $436$ ou $444\text{ Hz}$. Como aumentar a frequência reduziu o batimento para $2\text{ Hz}$, a corda estava abaixo de $440$ e se aproximou dele ($436\to438\text{ Hz}$).`,
            },
            {
              label: r`$444\text{ Hz}$`,
              feedback: r`Se estivesse em $444\text{ Hz}$ e você apertasse a corda (subindo para $446\text{ Hz}$), a diferença em relação a $440\text{ Hz}$ aumentaria para $6\text{ Hz}$, em vez de cair para $2\text{ Hz}$.`,
            },
            {
              label: r`$438\text{ Hz}$`,
              feedback: r`$438\text{ Hz}$ é a frequência **depois** de apertar (quando o batimento já caiu para $2\text{ Hz}$), não a inicial.`,
            },
          ],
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
          text: r`Você já reparou no som de uma ambulância passando na rua: enquanto ela vem vindo, a sirene soa mais aguda; assim que passa por você e começa a se afastar, o som cai para um tom mais grave. Essa mudança na frequência percebida sempre que há movimento relativo entre a fonte sonora e o observador ao longo da linha que os liga é o **Efeito Doppler**.`,
        },
        {
          type: "intuition",
          title: "Por que o tom muda?",
          text: r`Pense em dois mecanismos diferentes: se a **fonte se move em sua direção**, ela persegue as frentes de onda que acabou de emitir, espremendo o comprimento de onda $\lambda$ na sua frente — mais cristas chegam a você por segundo ($f'>f$). Se **você (observador) corre em direção à fonte**, o $\lambda$ no ar não muda, mas você cruza as frentes de onda mais depressa ($f'>f$).`,
        },
        {
          type: "formula",
          title: "Fórmula geral do Efeito Doppler (para ondas mecânicas)",
          text: r`$$f'=f\,\frac{v\pm v_o}{v\mp v_f}$$ onde $v$ é a velocidade do som no meio, $v_o$ é a velocidade do observador e $v_f$ é a velocidade da fonte (todas em relação ao meio). Use os **sinais de cima** ($\frac{v+v_o}{v-v_f}$) para **aproximação** e os **sinais de baixo** ($\frac{v-v_o}{v+v_f}$) para **afastamento**.`,
        },
        {
          type: "recipe",
          title: "Como acertar os sinais toda vez (sem decorar)",
          steps: [
            r`Lembre quem vai onde: **observador ($v_o$) no numerador**, **fonte ($v_f$) no denominador**.`,
            r`Olhe para o **observador**: ele se aproxima da fonte? A frequência deve **subir**, então use **$+$** no numerador ($v+v_o$). Se afasta? Use **$-$** ($v-v_o$).`,
            r`Olhe para a **fonte**: ela se aproxima do observador? A frequência deve **subir**, logo o denominador precisa diminuir — use **$-$** ($v-v_f$). Se afasta? Use **$+$** ($v+v_f$).`,
            r`**Eco em um alvo móvel:** aplique o Doppler duas vezes! Primeiro, o alvo **ouve** o som como observador ($f_1$); depois, o alvo **reemite** $f_1$ como fonte.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "enquanto a ambulância se aproxima em velocidade constante, a frequência vai ficando cada vez mais aguda?" **Não!** Com velocidade constante, a frequência ouvida é um valor **fixo** mais agudo durante toda a aproximação, e outro valor **fixo** mais grave durante todo o afastamento. E a distância não entra na fórmula — só as velocidades.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Ambulância chegando e indo embora",
          open: true,
          statement: r`Uma ambulância move-se a $20\text{ m/s}$ com sirene de frequência própria $f=700\text{ Hz}$ ($v_{\text{som}}=340\text{ m/s}$). O que ouve um pedestre parado ($v_o=0$) quando ela se aproxima e quando ela se afasta?`,
          understand: r`Como o pedestre está parado, $v_o=0$ no numerador. Vamos apenas escolher o sinal certo para $v_f=20\text{ m/s}$ no denominador em cada etapa.`,
          steps: [
            r`**Na aproximação:** a fonte se aproxima, logo $f'$ deve aumentar — diminuímos o denominador ($v-v_f$): $$f'_{\text{aprox}}=700\cdot\frac{340}{340-20}=700\cdot\frac{340}{320}\approx743{,}8\text{ Hz}.$$`,
            r`**No afastamento:** a fonte se afasta, logo $f'$ deve diminuir — aumentamos o denominador ($v+v_f$): $$f'_{\text{afast}}=700\cdot\frac{340}{340+20}=700\cdot\frac{340}{360}\approx661{,}1\text{ Hz}.$$`,
          ],
          answer: r`$\approx744\text{ Hz}$ (aproximando) e $\approx661\text{ Hz}$ (afastando)`,
          takeaway: r`Se você quiser conferir rápido: na aproximação a fração precisa ser maior que $1$; no afastamento, menor que $1$.`,
        },
        {
          type: "checkpoint",
          question: r`Um carro a $30\text{ m/s}$ buzina ($400\text{ Hz}$) indo ao encontro de outro carro que vem na direção oposta a $20\text{ m/s}$ ($v_{\text{som}}=340\text{ m/s}$). Qual é a conta correta para a frequência ouvida pelo segundo carro?`,
          options: [
            {
              label: r`$400\cdot\dfrac{340+20}{340-30}$`,
              correct: true,
              feedback: r`Exato! Os dois carros estão se aproximando: o observador ($20\text{ m/s}$) aproxima-se da fonte ($+$ no numerador) e a fonte ($30\text{ m/s}$) aproxima-se do observador ($-$ no denominador).`,
            },
            {
              label: r`$400\cdot\dfrac{340+30}{340-20}$`,
              feedback: r`Você trocou fonte e observador de lugar! Lembre: quem emite a buzina ($30\text{ m/s}$) é a **fonte** e fica no **denominador**.`,
            },
            {
              label: r`$400\cdot\dfrac{340-20}{340+30}$`,
              feedback: r`Essa conta daria uma frequência menor que $400\text{ Hz}$, o que só acontece quando os carros estão se afastando.`,
            },
          ],
        },
      ],
    },
    {
      id: "mach",
      title: "Ondas de choque",
      blocks: [
        {
          type: "text",
          text: r`Quando uma fonte sonora viaja **mais rápido que o som** ($v_f>v$, regime supersônico), ela ultrapassa todas as frentes de onda que acabou de emitir. Em vez de viajarem na frente dela, essas esferas de pressão vão ficando para trás e se sobrepõem numa superfície cônica de alta pressão: uma **onda de choque**, chamada **cone de Mach**.`,
        },
        {
          type: "formula",
          title: "Ângulo do cone de Mach",
          text: r`$$\sin\theta=\frac{v}{v_f}=\frac{1}{\text{Mach}}$$ em que $\theta$ é o semiângulo do cone e $\text{Mach}=\dfrac{v_f}{v}$ é o número de Mach. Quanto mais rápido o objeto, menor $\theta$ (cone mais fechado).`,
        },
        {
          type: "warning",
          text: r`O estrondo sônico não é emitido só no segundo em que o avião cruza a velocidade do som: o cone de choque acompanha o jato durante **todo** o voo supersônico. Cada observador no solo ouve um estrondo quando a borda do cone varre o seu ouvido — em geral, quando o avião já passou bem à frente!`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Cone de Mach de um caça",
          open: true,
          statement: r`Um avião voa horizontalmente a $\text{Mach } 2{,}0$ (o dobro da velocidade do som). Qual é o semiângulo $\theta$ do cone de choque que ele produz?`,
          understand: r`O número de Mach já é a razão $v_f/v=2{,}0$. Basta aplicar $\sin\theta = 1/\text{Mach}$.`,
          steps: [
            r`**Aplique a relação do cone de Mach:** $$\sin\theta=\frac{1}{\text{Mach}}=\frac{1}{2}=0{,}5.$$`,
            r`**Encontre o ângulo:** o ângulo agudo cujo seno vale $0{,}5$ é $\theta=30^\circ$.`,
          ],
          answer: r`$\theta=30^\circ$`,
          takeaway: r`Para $v_f=v$ ($\text{Mach }1$), $\sin\theta=1 \implies \theta=90^\circ$ (uma parede plana de som na frente do avião). Acima disso, o cone vai fechando.`,
        },
        {
          type: "checkpoint",
          question: r`Se um jato acelera de $\text{Mach } 1{,}5$ para $\text{Mach } 3{,}0$, o que acontece com o semiângulo $\theta$ do seu cone de Mach?`,
          options: [
            {
              label: r`Aumenta (o cone fica mais aberto)`,
              feedback: r`Como $\sin\theta = 1/\text{Mach}$, aumentar o número de Mach diminui $\sin\theta$, portanto $\theta$ diminui.`,
            },
            {
              label: r`Diminui (o cone fica mais fechado e pontudo)`,
              correct: true,
              feedback: r`Correto! Quanto mais rápido o jato anda em relação ao som, mais para trás ficam as frentes antigas e mais estreito fica o cone ($\sin\theta = 1/3 < 1/1{,}5$).`,
            },
          ],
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
