import { ex, r } from "../algebra-linear/helpers";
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
      id: "mhs",
      title: "Equação do MHS",
      blocks: [
        {
          type: "formula",
          title: "Movimento harmônico simples",
          text: r`$$\frac{d^2x}{dt^2}=-\omega^2x,\qquad x=A\cos(\omega t+\phi),\qquad T=\frac{2\pi}{\omega},\ f=\frac1T$$`,
        },
        {
          type: "formula",
          title: "Velocidade e aceleração",
          text: r`$$v=-A\omega\sin(\omega t+\phi),\quad a=-\omega^2x,\quad v_{max}=A\omega,\quad a_{max}=A\omega^2$$`,
        },
        {
          type: "text",
          text: r`O MHS é a **projeção de um movimento circular uniforme** num diâmetro. A velocidade é máxima no centro e zero nos extremos; a aceleração é o contrário. Condições iniciais: $A=\sqrt{x_0^2+\left(\frac{v_0}{\omega}\right)^2}$ e $\tan\phi=-\frac{v_0}{\omega x_0}$.`,
        },
        {
          type: "example",
          statement: r`$x=0{,}1\cos(4t)$ (SI). Amplitude, período, $v_{max}$ e $a_{max}$.`,
          steps: [r`$A=0{,}1$ m; $T=\frac{2\pi}{4}=1{,}57$ s.`, r`$v_{max}=0{,}4$ m/s; $a_{max}=1{,}6$ m/s².`],
          answer: r`$A=0{,}1$ m, $T\approx1{,}57$ s, $v_{max}=0{,}4$ m/s, $a_{max}=1{,}6$ m/s²`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Período de $0{,}5$ s. Frequência angular?`, r`$2\pi/T$.`, [r`$4\pi$.`], r`$\approx12{,}6$ rad/s`),
      ex(r`$x=3\cos(2t)$ cm. Amplitude?`, r`Coeficiente.`, [r`$3$ cm.`], r`$3$ cm`),
      ex(r`Onde a velocidade é máxima no MHS?`, r`Energia cinética máxima.`, [r`No ponto de equilíbrio.`], r`No equilíbrio ($x=0$)`),
      ex(r`Onde a aceleração é máxima?`, r`$a=-\omega^2x$.`, [r`Nos extremos.`], r`Nos extremos ($x=\pm A$)`),
      ex(r`$A=0{,}2$ m e $\omega=5$ rad/s. Velocidade máxima?`, r`$A\omega$.`, [r`$1$.`], r`$1$ m/s`),
    ],
    [
      ex(r`$x=0{,}05\cos(10t+\pi/3)$. Posição em $t=0$.`, r`$\cos\frac\pi3=0{,}5$.`, [r`$0{,}025$.`], r`$2{,}5$ cm`),
      ex(r`$f=2$ Hz e $A=4$ cm. Aceleração máxima?`, r`$\omega=4\pi$.`, [r`$0{,}04\cdot16\pi^2$.`], r`$\approx6{,}3$ m/s²`),
      ex(r`Velocidade em $x=A/2$ em função de $v_{max}$.`, r`$v=\omega\sqrt{A^2-x^2}$.`, [r`$\omega\sqrt{\frac34A^2}$.`], r`$\frac{\sqrt3}2v_{max}$`),
      ex(r`Começa em $x=0$ com $v_0>0$. Fase $\phi$ em $x=A\cos(\omega t+\phi)$?`, r`$\cos\phi=0$ e $\sin\phi<0$.`, [r`$\phi=-\frac\pi2$.`], r`$\phi=-\pi/2$`),
      ex(r`Tempo para ir de $x=A$ a $x=A/2$.`, r`$\cos\omega t=\frac12$.`, [r`$\omega t=\frac\pi3$.`], r`$T/6$`),
    ],
    [
      ex(r`$x_0=0{,}1$ m, $v_0=0{,}4$ m/s, $\omega=4$ rad/s. Amplitude?`, r`$\sqrt{x_0^2+(v_0/\omega)^2}$.`, [r`$\sqrt{0{,}01+0{,}01}$.`], r`$\approx0{,}141$ m`),
      ex(r`Fase no caso anterior.`, r`$\tan\phi=-\frac{v_0}{\omega x_0}=-1$, com $x_0>0$.`, [r`$\phi=-\frac\pi4$.`], r`$\phi=-\pi/4$`),
      ex(r`Pistão de motor com curso de $10$ cm a $3000$ rpm (aproximadamente MHS). Aceleração máxima?`, r`$A=0{,}05$, $\omega=314$.`, [r`$0{,}05\cdot98\,600$.`], r`$\approx4900$ m/s² ($\approx500g$)`),
      ex(r`Moeda sobre uma plataforma em MHS vertical com $f=5$ Hz. Amplitude máxima sem a moeda se soltar ($g=10$)?`, r`$a_{max}=g$.`, [r`$A=\frac{g}{\omega^2}=\frac{10}{987}$.`], r`$\approx1$ cm`),
      ex(r`Mostre que $x=B\cos\omega t+C\sin\omega t$ é um MHS e ache a amplitude.`, r`Escreva como $A\cos(\omega t+\phi)$.`, [r`$A\cos\phi=B$; $-A\sin\phi=C$.`], r`$A=\sqrt{B^2+C^2}$`),
    ],
    [
      ex(r`Túnel reto pelo centro da Terra (densidade uniforme). Mostre que um objeto faz MHS e ache o período ($R=6{,}4\times10^6$ m, $g=9{,}8$).`, r`Dentro da esfera, $g(r)=g\frac rR$.`, [r`$\ddot r=-\frac gRr$: $\omega=\sqrt{g/R}$.`, r`$T=2\pi\sqrt{\frac{6{,}4\times10^6}{9{,}8}}$.`], r`$T\approx84$ min`),
      ex(r`Duas partículas em MHS com mesmo $A$ e $\omega$, defasadas de $\pi/2$, cada uma num eixo. Trajetória do ponto $(x,y)$?`, r`$x=A\cos\omega t$, $y=A\sin\omega t$.`, [r`$x^2+y^2=A^2$.`], r`Círculo`),
      ex(r`Soma de $x_1=A\cos\omega t$ e $x_2=A\cos(\omega t+\delta)$. Amplitude resultante?`, r`Fasores.`, [r`$A_R=2A\cos\frac\delta2$.`], r`$2A|\cos(\delta/2)|$`),
      ex(r`Tempo médio em que a partícula passa com $|x|>A/2$ numa oscilação.`, r`$|\cos\theta|>\frac12$ ocupa que fração do ciclo?`, [r`$|\cos\theta|>\frac12$ para $\theta\in(-\frac\pi3,\frac\pi3)$ e equivalentes: $\frac23$ do ciclo.`], r`$2/3$ do período`),
      ex(r`Mostre que $v^2=\omega^2(A^2-x^2)$ a partir de $x(t)$ e $v(t)$.`, r`$\sin^2+\cos^2$.`, [r`$\frac{x^2}{A^2}+\frac{v^2}{A^2\omega^2}=1$.`], r`$v^2=\omega^2(A^2-x^2)$`),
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
          type: "formula",
          title: "Período",
          text: r`$$m\ddot x=-kx,\qquad \omega=\sqrt{\frac km},\qquad T=2\pi\sqrt{\frac mk}$$ O período não depende da amplitude.`,
        },
        {
          type: "text",
          text: r`**Mola vertical:** o peso só desloca o equilíbrio em $\Delta=\frac{mg}{k}$. Medindo $x$ a partir do novo equilíbrio, o movimento é o mesmo MHS com $\omega=\sqrt{k/m}$. Daí $T=2\pi\sqrt{\Delta/g}$.`,
        },
        {
          type: "example",
          statement: r`Massa de $0{,}5$ kg numa mola de $200$ N/m. Período e frequência?`,
          steps: [r`$\omega=\sqrt{400}=20$ rad/s.`, r`$T=\frac{2\pi}{20}=0{,}314$ s; $f=3{,}18$ Hz.`],
          answer: r`$T\approx0{,}31$ s e $f\approx3{,}2$ Hz`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$m=1$ kg e $k=100$ N/m. $\omega$?`, r`$\sqrt{k/m}$.`, [r`$10$.`], r`$10$ rad/s`),
      ex(r`Se a massa quadruplica, o período...`, r`$T\propto\sqrt m$.`, [r`Dobra.`], r`Dobra`),
      ex(r`Se $k$ quadruplica, a frequência...`, r`$f\propto\sqrt k$.`, [r`Dobra.`], r`Dobra`),
      ex(r`Mola esticada $10$ cm por uma massa pendurada ($g=10$). Período?`, r`$2\pi\sqrt{\Delta/g}$.`, [r`$2\pi\sqrt{0{,}01}$.`], r`$\approx0{,}63$ s`),
      ex(r`O período depende da amplitude?`, r`MHS ideal.`, [r`Não.`], r`Não`),
    ],
    [
      ex(r`Que massa numa mola de $50$ N/m dá $T=1$ s?`, r`$m=\frac{kT^2}{4\pi^2}$.`, [r`$\frac{50}{39{,}5}$.`], r`$\approx1{,}27$ kg`),
      ex(r`Massa $m$ com duas molas iguais $k$ em paralelo. Período?`, r`$k_{eq}=2k$.`, [r`$2\pi\sqrt{\frac m{2k}}$.`], r`$T_0/\sqrt2$`),
      ex(r`Mesmas molas em série.`, r`$k_{eq}=k/2$.`, [r`$2\pi\sqrt{\frac{2m}{k}}$.`], r`$\sqrt2\,T_0$`),
      ex(r`Mola cortada ao meio: nova constante?`, r`Metade do comprimento, metade da deformação.`, [r`$2k$.`], r`$2k$`),
      ex(r`Astronauta numa "balança" de mola em órbita oscila com $T=2$ s numa cadeira de $k=600$ N/m (cadeira de $10$ kg). Massa dele?`, r`$m_{total}=\frac{kT^2}{4\pi^2}$.`, [r`$\frac{600\cdot4}{39{,}5}=60{,}8$.`], r`$\approx50{,}8$ kg`),
    ],
    [
      ex(r`Massa de $2$ kg em $k=800$ N/m solta de $x=0{,}05$ m. Velocidade em $x=0{,}03$ m?`, r`$\omega\sqrt{A^2-x^2}$.`, [r`$20\sqrt{0{,}0025-0{,}0009}=20\cdot0{,}04$.`], r`$0{,}8$ m/s`),
      ex(r`Massa pendurada estica a mola $2$ cm. Puxada mais $3$ cm e solta. Amplitude e período ($g=10$)?`, r`Amplitude a partir do equilíbrio.`, [r`$A=3$ cm; $T=2\pi\sqrt{0{,}002}$.`], r`$A=3$ cm e $T\approx0{,}28$ s`),
      ex(r`Corpo de $4$ kg numa mola oscila com $T=0{,}5$ s. Que massa somar para $T=1$ s?`, r`$T\propto\sqrt m$.`, [r`Massa total $16$ kg.`], r`$12$ kg`),
      ex(r`Massa entre duas molas $k_1$ e $k_2$ presas em paredes opostas. Período?`, r`Deslocado $x$, as duas puxam de volta.`, [r`$F=-(k_1+k_2)x$.`], r`$2\pi\sqrt{m/(k_1+k_2)}$`),
      ex(r`Bloco de $1$ kg a $2$ m/s bate e gruda em outro de $1$ kg preso a uma mola de $100$ N/m em repouso. Amplitude?`, r`Choque inelástico, depois MHS.`, [r`$V=1$ m/s; $\omega=\sqrt{50}$.`, r`$A=\frac{V}{\omega}=\frac1{7{,}07}$.`], r`$\approx0{,}14$ m`),
    ],
    [
      ex(r`Mola com massa $m_s$: mostre que o período fica $2\pi\sqrt{\frac{m+m_s/3}{k}}$.`, r`Energia cinética da mola com velocidade linear ao longo dela.`, [r`$K_{mola}=\int_0^L\frac12\frac{m_s}{L}\left(\frac{y}{L}v\right)^2dy=\frac16m_sv^2$.`], r`Massa efetiva $m+m_s/3$`),
      ex(r`Cilindro maciço (massa $M$, raio $R$) preso pelo eixo a uma mola, rolando sem deslizar. Período?`, r`$K=\frac34M\dot x^2$.`, [r`Energia: $\frac34M\dot x^2+\frac12kx^2$: massa efetiva $\frac32M$.`], r`$2\pi\sqrt{\frac{3M}{2k}}$`),
      ex(r`Dois blocos $m_1$ e $m_2$ ligados por mola numa mesa lisa. Frequência de oscilação?`, r`Massa reduzida.`, [r`$\mu=\frac{m_1m_2}{m_1+m_2}$.`], r`$\omega=\sqrt{k/\mu}$`),
      ex(r`Massa ligada a duas molas iguais perpendiculares ao movimento, esticadas com tração $T$ e comprimento $L$. Para pequenas oscilações transversais, $\omega$?`, r`Componente transversal $2T\frac{y}{L}$.`, [r`$m\ddot y=-\frac{2T}{L}y$.`], r`$\omega=\sqrt{2T/(mL)}$`),
      ex(r`Bloco numa mola sobre uma mesa com atrito cinético $\mu$. Mostre que a amplitude cai $\frac{2\mu mg}{k}$ a cada meio ciclo.`, r`Energia perdida em meio ciclo.`, [r`$\frac12k(A_1^2-A_2^2)=\mu mg(A_1+A_2)$.`, r`$\frac12k(A_1-A_2)=\mu mg$.`], r`$A_1-A_2=2\mu mg/k$ (decai linearmente)`),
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
          type: "formula",
          title: "Energias no MHS",
          text: r`$$E=\tfrac12kA^2=\tfrac12mv^2+\tfrac12kx^2,\qquad v=\pm\omega\sqrt{A^2-x^2}$$ Em média, metade da energia é cinética e metade potencial: $\bar K=\bar U=\frac E2$.`,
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
  ],
  exercises: [
    [
      ex(r`$k=200$ N/m e $A=0{,}1$ m. Energia total?`, r`$\frac12kA^2$.`, [r`$1$.`], r`$1$ J`),
      ex(r`Se a amplitude triplica, a energia...`, r`$A^2$.`, [r`$9$ vezes.`], r`Fica $9$ vezes maior`),
      ex(r`No extremo, quanto vale a energia cinética?`, r`$v=0$.`, [r`Zero.`], r`Zero`),
      ex(r`No equilíbrio, quanto vale a potencial elástica?`, r`$x=0$.`, [r`Zero.`], r`Zero`),
      ex(r`$E=2$ J; massa de $1$ kg. Velocidade máxima?`, r`$\frac12mv^2=E$.`, [r`$v^2=4$.`], r`$2$ m/s`),
    ],
    [
      ex(r`$k=100$ N/m, $A=0{,}2$ m. Energia cinética em $x=0{,}1$ m?`, r`$E-U$.`, [r`$2-0{,}5$.`], r`$1{,}5$ J`),
      ex(r`Em que fração da amplitude $K=3U$?`, r`$U=E/4$.`, [r`$x^2=A^2/4$.`], r`$x=\pm A/2$`),
      ex(r`Massa de $0{,}5$ kg com $v_{max}=2$ m/s e $\omega=10$ rad/s. Amplitude e energia?`, r`$A=v_{max}/\omega$.`, [r`$A=0{,}2$; $E=\frac12\cdot0{,}5\cdot4$.`], r`$A=0{,}2$ m e $E=1$ J`),
      ex(r`Energia média cinética num período, se $E=4$ J.`, r`Metade.`, [r`$2$.`], r`$2$ J`),
      ex(r`Massa-mola com $E=0{,}36$ J e $k=200$ N/m. Amplitude?`, r`$A=\sqrt{2E/k}$.`, [r`$\sqrt{0{,}0036}$.`], r`$0{,}06$ m`),
    ],
    [
      ex(r`Bloco de $2$ kg a $3$ m/s comprime uma mola de $k=450$ N/m (sem atrito) e volta. Compressão máxima e tempo de contato?`, r`Meio período.`, [r`$A=v\sqrt{m/k}=3\cdot\frac{1}{15}=0{,}2$ m.`, r`$\frac T2=\pi\sqrt{m/k}=\frac{\pi}{15}$.`], r`$0{,}2$ m e $\approx0{,}21$ s`),
      ex(r`Pêndulo de $1$ m com amplitude angular de $10°$ e massa de $0{,}2$ kg. Energia ($g=10$)?`, r`$mgL(1-\cos\theta)$.`, [r`$2\cdot0{,}0152$.`], r`$\approx0{,}030$ J`),
      ex(r`Mola vertical: mostre que a energia total (elástica + gravitacional + cinética) se escreve $\frac12ky^2+\frac12mv^2$ + constante, com $y$ medido do equilíbrio.`, r`Expanda $\frac12k(y+\Delta)^2-mgy$.`, [r`$k\Delta=mg$ cancela os termos lineares.`], r`Mesma forma do caso horizontal`),
      ex(r`Oscilador com $E=1$ J perde $2\%$ da energia por ciclo. Quanto cai a amplitude por ciclo?`, r`$E\propto A^2$.`, [r`$\sqrt{0{,}98}=0{,}99$.`], r`$\approx1\%$`),
      ex(r`Massa-mola com $\omega=5$ rad/s; em $t=0$, $x=0{,}03$ m e $v=0{,}2$ m/s. Amplitude pela energia.`, r`$A^2=x^2+v^2/\omega^2$.`, [r`$0{,}0009+0{,}0016$.`], r`$0{,}05$ m`),
    ],
    [
      ex(r`Mostre que $\bar K=\frac E2$ calculando a média de $\sin^2$ num período.`, r`$\overline{\sin^2}=\frac12$.`, [r`$K=E\sin^2(\omega t+\phi)$.`], r`$\bar K=E/2$`),
      ex(r`Partícula numa energia potencial $U=U_0\left(1-\cos\frac{x}{a}\right)$. Período para pequenas oscilações?`, r`$U\approx\frac{U_0}{2a^2}x^2$.`, [r`$k_{ef}=\frac{U_0}{a^2}$.`], r`$T=2\pi a\sqrt{m/U_0}$`),
      ex(r`Molécula diatômica: $U=D(1-e^{-a(r-r_0)})^2$ (Morse). Frequência de vibração pequena?`, r`$U''(r_0)$.`, [r`Perto de $r_0$: $U\approx Da^2(r-r_0)^2$; $k=2Da^2$.`], r`$\omega=a\sqrt{2D/\mu}$`),
      ex(r`Por que, na energia potencial perto de qualquer mínimo, as pequenas oscilações são harmônicas?`, r`Série de Taylor.`, [r`$U\approx U_0+\frac12U''(x_0)(x-x_0)^2$: o termo linear some no mínimo.`], r`Porque $U$ é aproximadamente quadrática perto do mínimo`),
      ex(r`Massa-mola em que a mola tem $U=\frac12kx^2+\frac14\beta x^4$. O período cresce ou diminui com a amplitude se $\beta>0$?`, r`Mola mais dura em grandes amplitudes.`, [r`Força restauradora maior que a linear: oscila mais rápido.`], r`Diminui`),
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
      id: "pendulos",
      title: "Pêndulo simples e físico",
      blocks: [
        {
          type: "formula",
          title: "Pêndulo simples",
          text: r`$$\ddot\theta=-\frac gL\sin\theta\approx-\frac gL\theta,\qquad T=2\pi\sqrt{\frac Lg}$$ Vale para ângulos pequenos (até uns $15°$). Não depende da massa.`,
        },
        {
          type: "formula",
          title: "Pêndulo físico e de torção",
          text: r`$$T=2\pi\sqrt{\frac{I}{mgd}},\qquad T_{torção}=2\pi\sqrt{\frac{I}{\kappa}}$$ $d$ é a distância do eixo ao centro de massa; $\kappa$ é a constante de torção do fio ($\tau=-\kappa\theta$).`,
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
      ex(r`Pêndulo de $1$ m ($g=9{,}8$). Período?`, r`$2\pi\sqrt{L/g}$.`, [r`$2\pi\cdot0{,}319$.`], r`$\approx2{,}0$ s`),
      ex(r`Comprimento quadruplica: período?`, r`$\sqrt L$.`, [r`Dobra.`], r`Dobra`),
      ex(r`Massa dobra: período?`, r`Não depende da massa.`, [r`Igual.`], r`Não muda`),
      ex(r`Pêndulo na Lua ($g$ seis vezes menor): período?`, r`$1/\sqrt g$.`, [r`$\sqrt6\approx2{,}45$ vezes.`], r`$\approx2{,}45$ vezes maior`),
      ex(r`Comprimento de um pêndulo com $T=2$ s ($g=9{,}8$).`, r`$L=\frac{gT^2}{4\pi^2}$.`, [r`$\frac{9{,}8\cdot4}{39{,}5}$.`], r`$\approx0{,}99$ m`),
    ],
    [
      ex(r`Pêndulo de $0{,}5$ m oscila $20$ vezes em $28{,}4$ s. Valor de $g$?`, r`$T=1{,}42$ s.`, [r`$g=\frac{4\pi^2\cdot0{,}5}{2{,}016}$.`], r`$\approx9{,}79$ m/s²`),
      ex(r`Pêndulo num elevador acelerando para cima a $a$. Período?`, r`$g$ efetivo.`, [r`$g+a$.`], r`$2\pi\sqrt{L/(g+a)}$`),
      ex(r`Aro de raio $R$ pendurado num prego pela borda. Período?`, r`$I=2mR^2$, $d=R$.`, [r`$2\pi\sqrt{\frac{2R}{g}}$.`], r`$2\pi\sqrt{2R/g}$`),
      ex(r`Velocidade máxima de um pêndulo de $1$ m com amplitude de $0{,}1$ rad ($g=9{,}8$).`, r`$v=L\theta_0\omega$.`, [r`$1\cdot0{,}1\cdot3{,}13$.`], r`$\approx0{,}31$ m/s`),
      ex(r`Pêndulo de torção com disco de $I=0{,}01$ kg·m² e $T=2$ s. Constante de torção?`, r`$\kappa=\frac{4\pi^2I}{T^2}$.`, [r`$\frac{0{,}395}{4}$.`], r`$\approx0{,}099$ N·m/rad`),
    ],
    [
      ex(r`Relógio de pêndulo acerta ao nível do mar. No alto de uma montanha, $g$ é $0{,}1\%$ menor. Atrasa quanto por dia?`, r`$\frac{\Delta T}T=\frac12\frac{\Delta g}g$.`, [r`$5\times10^{-4}\cdot86\,400$.`], r`$\approx43$ s por dia`),
      ex(r`Barra de comprimento $L$ pendurada a uma distância $d$ do centro. Que $d$ dá o menor período?`, r`$T\propto\sqrt{\frac{L^2/12+d^2}{d}}$.`, [r`Derive $\frac{L^2}{12d}+d$: mínimo em $d^2=\frac{L^2}{12}$.`], r`$d=L/\sqrt{12}\approx0{,}29L$`),
      ex(r`Comprimento equivalente de um pêndulo físico.`, r`Compare com $2\pi\sqrt{L/g}$.`, [r`$L_{eq}=\frac{I}{md}$.`], r`$L_{eq}=I/(md)$`),
      ex(r`Pêndulo num vagão acelerando horizontalmente a $a$. Período?`, r`$g_{ef}=\sqrt{g^2+a^2}$.`, [r`Equilíbrio inclinado; oscila em torno dele.`], r`$2\pi\sqrt{L/\sqrt{g^2+a^2}}$`),
      ex(r`Disco de raio $R$ pendurado por um ponto a $R/2$ do centro. Período?`, r`$I=\frac12mR^2+m\frac{R^2}4$.`, [r`$I=\frac34mR^2$, $d=\frac R2$: $T=2\pi\sqrt{\frac{3R}{2g}}$.`], r`$2\pi\sqrt{3R/(2g)}$`),
    ],
    [
      ex(r`Correção de amplitude: $T\approx T_0\left(1+\frac{\theta_0^2}{16}\right)$. Erro para $\theta_0=20°$?`, r`$\theta_0=0{,}349$ rad.`, [r`$\frac{0{,}122}{16}$.`], r`$\approx0{,}76\%$ a mais`),
      ex(r`Pêndulo de Foucault: por que o plano de oscilação gira?`, r`Rotação da Terra.`, [r`O plano fica fixo no espaço (sem torque horizontal); a Terra gira por baixo.`], r`A Terra gira sob o plano de oscilação`),
      ex(r`Período de Foucault numa latitude $\lambda$.`, r`Componente da rotação na vertical.`, [r`$\frac{24\text{ h}}{\sin\lambda}$.`], r`$24\text{ h}/\sin\lambda$ (no polo, $24$ h; no Rio, $\approx62$ h)`),
      ex(r`Pêndulo de $L=1$ m solto de $90°$. Período é maior ou menor que $2$ s?`, r`Amplitude grande.`, [r`O período cresce com a amplitude: $\approx1{,}18T_0$.`], r`Maior ($\approx2{,}37$ s)`),
      ex(r`Mostre que um pêndulo físico tem o mesmo período quando pendurado pelo centro de oscilação (a $L_{eq}$ do eixo).`, r`Eixos paralelos: $I=I_{cm}+md^2$.`, [r`$L_{eq}=d+\frac{I_{cm}}{md}$. Pendurado a $d'=\frac{I_{cm}}{md}$ do CM: $L'_{eq}=d'+\frac{I_{cm}}{md'}=d'+d$.`], r`$L'_{eq}=L_{eq}$ (pêndulo reversível de Kater)`),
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
          type: "formula",
          title: "Oscilador amortecido",
          text: r`$$m\ddot x+b\dot x+kx=0,\qquad x=Ae^{-bt/2m}\cos(\omega't+\phi),\qquad \omega'=\sqrt{\omega_0^2-\left(\frac{b}{2m}\right)^2}$$`,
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
      ],
    },
    {
      id: "forcadas",
      title: "Oscilações forçadas",
      blocks: [
        {
          type: "formula",
          title: "Amplitude forçada",
          text: r`$$m\ddot x+b\dot x+kx=F_0\cos\omega t,\qquad A=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+(b\omega/m)^2}}$$ Depois do transiente, o sistema oscila na frequência da força. A amplitude é máxima perto de $\omega=\omega_0$: **ressonância**.`,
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
      ex(r`O que é ressonância?`, r`Frequência da força.`, [r`Amplitude máxima quando a força tem a frequência natural.`], r`Amplitude máxima com força na frequência natural`),
      ex(r`Amortecedor de carro deve trabalhar em qual regime?`, r`Voltar rápido sem pular.`, [r`Perto do crítico.`], r`Crítico (ou perto dele)`),
      ex(r`No subamortecido, como cai a amplitude?`, r`Exponencial.`, [r`$e^{-bt/2m}$.`], r`Exponencialmente`),
      ex(r`$m=2$ kg, $k=50$ N/m. Valor de $b$ para amortecimento crítico.`, r`$b=2\sqrt{km}$.`, [r`$2\cdot10$.`], r`$20$ kg/s`),
      ex(r`Em regime permanente, com que frequência oscila um sistema forçado?`, r`Frequência da força.`, [r`A da força externa.`], r`A frequência da força`),
    ],
    [
      ex(r`$m=0{,}5$ kg, $b=0{,}1$ kg/s. Tempo para a amplitude cair a $1/e$.`, r`$\frac{2m}{b}$.`, [r`$10$.`], r`$10$ s`),
      ex(r`Energia de um oscilador cai à metade em $5$ s. E a amplitude, em quanto tempo cai à metade?`, r`$E\propto A^2$.`, [r`$A$ cai a $\frac1{\sqrt2}$ em $5$ s; à metade em $10$ s.`], r`$10$ s`),
      ex(r`$m=1$, $k=16$, $b=10$. Qual o regime?`, r`Compare $b$ com $2\sqrt{km}=8$.`, [r`$10>8$.`], r`Superamortecido`),
      ex(r`Fator $Q$ de $m=1$ kg, $\omega_0=20$ rad/s, $b=0{,}5$ kg/s.`, r`$\frac{m\omega_0}{b}$.`, [r`$40$.`], r`$40$`),
      ex(r`Amplitude na ressonância exata ($\omega=\omega_0$) com $F_0=2$ N, $b=0{,}5$, $\omega_0=20$.`, r`$A=\frac{F_0}{b\omega_0}$.`, [r`$\frac{2}{10}$.`], r`$0{,}2$ m`),
    ],
    [
      ex(r`Força de $1$ N a $\omega=5$ rad/s em $m=1$ kg, $k=100$ N/m, $b$ desprezível. Amplitude?`, r`$\frac{F_0/m}{|\omega_0^2-\omega^2|}$.`, [r`$\frac{1}{75}$.`], r`$\approx1{,}3$ cm`),
      ex(r`Uma ponte tem frequência natural de $2$ Hz. Soldados devem marchar em passo cadenciado sobre ela?`, r`Ressonância.`, [r`Passos de $\sim2$ Hz poderiam excitá-la.`], r`Não: devem quebrar o passo`),
      ex(r`Mostre que, para $b$ pequeno, a energia decai como $e^{-bt/m}$.`, r`$E\propto A^2$.`, [r`$A^2\propto e^{-bt/m}$.`], r`$E=E_0e^{-bt/m}$`),
      ex(r`Decremento logarítmico: razão entre amplitudes sucessivas é $1{,}2$. Ache $\frac{b}{2m}$ se $T=0{,}5$ s.`, r`$\ln\frac{A_n}{A_{n+1}}=\frac{b}{2m}T$.`, [r`$\frac{\ln1{,}2}{0{,}5}$.`], r`$\approx0{,}36$ s⁻¹`),
      ex(r`Largura da ressonância: mostre que $\Delta\omega\approx\frac{\omega_0}{Q}$ (meia potência).`, r`Perto de $\omega_0$: $\omega_0^2-\omega^2\approx2\omega_0\delta$.`, [r`Potência cai à metade quando $2\omega_0\delta=\frac{b\omega_0}{m}$: $\delta=\frac{b}{2m}$.`, r`$\Delta\omega=2\delta=\frac bm=\frac{\omega_0}Q$.`], r`$\Delta\omega=\omega_0/Q$`),
    ],
    [
      ex(r`Defasagem entre força e deslocamento na ressonância.`, r`$\tan\delta=\frac{b\omega/m}{\omega_0^2-\omega^2}$.`, [r`Denominador zero: $\delta=90°$.`], r`$90°$ (o deslocamento atrasa um quarto de ciclo)`),
      ex(r`Frequência de máxima amplitude com amortecimento.`, r`Minimize o denominador.`, [r`$\omega_r^2=\omega_0^2-\frac{b^2}{2m^2}$.`], r`$\omega_r=\sqrt{\omega_0^2-b^2/(2m^2)}$, um pouco abaixo de $\omega_0$`),
      ex(r`Potência média absorvida na ressonância: $\bar P=\frac{F_0^2}{2b}$. Mostre.`, r`$v_{max}=A\omega_0$ e $P=bv^2$ em média.`, [r`$A=\frac{F_0}{b\omega_0}$; $\bar P=\frac12bv_{max}^2=\frac12b\frac{F_0^2}{b^2}$.`], r`$\bar P=F_0^2/(2b)$`),
      ex(r`Solução do caso crítico: $x=(A+Bt)e^{-\omega_0t}$. Verifique.`, r`Substitua na equação com $b=2m\omega_0$.`, [r`$\ddot x+2\omega_0\dot x+\omega_0^2x=0$ é satisfeita: o termo $Bt$ é a segunda solução da raiz dupla.`], r`Satisfaz a equação (raiz dupla $-\omega_0$)`),
      ex(r`Uma taça quebra com a voz de um cantor. Por que é preciso uma nota precisa e sustentada?`, r`$Q$ alto.`, [r`A taça tem $Q$ alto: ressonância estreita e que acumula energia ao longo de muitos ciclos.`], r`Ressonância estreita ($Q$ alto) que precisa de tempo para crescer`),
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
      title: "Conceitos",
      blocks: [
        {
          type: "text",
          text: r`Uma **onda** transporta energia e momento sem transportar matéria. **Mecânicas** precisam de meio (som, corda); **eletromagnéticas**, não. **Transversais:** o meio vibra perpendicular à propagação (corda); **longitudinais:** paralelo (som).`,
        },
        {
          type: "formula",
          title: "Onda harmônica",
          text: r`$$y(x,t)=A\sin(kx-\omega t+\phi),\qquad k=\frac{2\pi}{\lambda},\quad \omega=2\pi f,\quad v=\lambda f=\frac\omega k$$ $kx-\omega t$: onda indo para $+x$; $kx+\omega t$: para $-x$.`,
        },
        {
          type: "text",
          text: r`A frequência é fixada pela **fonte**; a velocidade, pelo **meio**. Ao mudar de meio, a frequência fica e o comprimento de onda muda.`,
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
      ex(r`Onda com $f=50$ Hz e $\lambda=2$ m. Velocidade?`, r`$\lambda f$.`, [r`$100$.`], r`$100$ m/s`),
      ex(r`O som é onda transversal ou longitudinal?`, r`Direção de vibração.`, [r`O ar vibra na direção da propagação.`], r`Longitudinal`),
      ex(r`Som a $340$ m/s com $f=170$ Hz. Comprimento de onda?`, r`$v/f$.`, [r`$2$.`], r`$2$ m`),
      ex(r`Ondas transportam matéria?`, r`Energia.`, [r`Não; transportam energia.`], r`Não, transportam energia`),
      ex(r`Período de uma onda de $25$ Hz.`, r`$1/f$.`, [r`$0{,}04$.`], r`$0{,}04$ s`),
    ],
    [
      ex(r`$y=0{,}05\sin(2\pi x+10\pi t)$. Sentido e velocidade.`, r`$+\omega t$.`, [r`$v=\frac{10\pi}{2\pi}=5$.`], r`$5$ m/s para $-x$`),
      ex(r`Velocidade máxima de um ponto da corda na onda anterior.`, r`$A\omega$.`, [r`$0{,}05\cdot10\pi$.`], r`$\approx1{,}57$ m/s`),
      ex(r`Som passa do ar ($340$ m/s) para a água ($1480$ m/s) com $500$ Hz. Novos $f$ e $\lambda$?`, r`$f$ fica.`, [r`$\lambda=\frac{1480}{500}$.`], r`$500$ Hz e $2{,}96$ m`),
      ex(r`Ondas no mar com $\lambda=20$ m passam a cada $4$ s. Velocidade?`, r`$\lambda/T$.`, [r`$5$.`], r`$5$ m/s`),
      ex(r`Escreva a onda com $A=1$ cm, $\lambda=0{,}5$ m, $f=10$ Hz, indo para $+x$.`, r`$k=4\pi$, $\omega=20\pi$.`, [r`$y=0{,}01\sin(4\pi x-20\pi t)$.`], r`$y=0{,}01\sin(4\pi x-20\pi t)$`),
    ],
    [
      ex(r`Defasagem entre dois pontos separados por $0{,}25$ m numa onda de $\lambda=1$ m.`, r`$k\Delta x$.`, [r`$2\pi\cdot0{,}25$.`], r`$\pi/2$`),
      ex(r`Mostre que $y=f(x-vt)$ satisfaz a equação de onda $\frac{\partial^2y}{\partial t^2}=v^2\frac{\partial^2y}{\partial x^2}$.`, r`Regra da cadeia.`, [r`$\partial_t^2y=v^2f''$; $\partial_x^2y=f''$.`], r`Satisfaz para qualquer $f$`),
      ex(r`Pulso $y=\frac{0{,}1}{1+(x-2t)^2}$. Velocidade e sentido?`, r`Forma $f(x-vt)$.`, [r`$v=2$.`], r`$2$ m/s para $+x$`),
      ex(r`Morcego emite $50$ kHz no ar ($340$ m/s). Menor objeto que "vê" (ordem de $\lambda$)?`, r`$\lambda=v/f$.`, [r`$\frac{340}{50\,000}$.`], r`$\approx7$ mm`),
      ex(r`Raio cai a $1{,}7$ km de distância. Quanto tempo depois do clarão ouvimos o trovão?`, r`Luz chega quase instantânea.`, [r`$\frac{1700}{340}$.`], r`$5$ s`),
    ],
    [
      ex(r`Por que, num tsunami, a onda cresce perto da costa?`, r`Em águas rasas, $v=\sqrt{gh}$.`, [r`A velocidade cai com a profundidade; a energia se concentra e a frente "freia", a altura aumenta.`], r`Velocidade cai e a energia se concentra numa onda mais alta`),
      ex(r`Velocidade de um tsunami no oceano com $4000$ m de profundidade ($g=10$).`, r`$\sqrt{gh}$.`, [r`$\sqrt{40\,000}$.`], r`$200$ m/s ($720$ km/h)`),
      ex(r`Ondas em águas profundas: $v=\sqrt{\frac{g\lambda}{2\pi}}$. Ondas longas andam mais rápido? Que fenômeno isso causa?`, r`$v$ depende de $\lambda$.`, [r`Sim: o meio é dispersivo.`], r`Sim; é dispersão (ondas se separam por comprimento)`),
      ex(r`Velocidade de grupo para $\omega=\sqrt{gk}$.`, r`$v_g=\frac{d\omega}{dk}$.`, [r`$\frac12\sqrt{\frac gk}=\frac12v_f$.`], r`$v_g=v_f/2$`),
      ex(r`Uma onda sonora no ar tem $\lambda=0{,}5$ m. Num metal onde o som anda a $5000$ m/s, qual $\lambda$?`, r`Mesma $f=680$ Hz.`, [r`$\frac{5000}{680}$.`], r`$\approx7{,}35$ m`),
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
      id: "corda",
      title: "Velocidade, reflexão e energia",
      blocks: [
        {
          type: "formula",
          title: "Velocidade na corda",
          text: r`$$v=\sqrt{\frac{T}{\mu}},\qquad \mu=\frac mL$$ Mais tensão, mais rápido; corda mais pesada, mais lento.`,
        },
        {
          type: "list",
          items: [
            r`**Extremidade fixa:** o pulso volta **invertido**.`,
            r`**Extremidade livre:** volta sem inverter.`,
            r`Indo para uma corda mais densa (mais lenta), o refletido inverte; para uma menos densa, não. O transmitido nunca inverte.`,
          ],
        },
        {
          type: "formula",
          title: "Potência transportada",
          text: r`$$\bar P=\tfrac12\mu v\omega^2A^2$$ Proporcional ao quadrado da amplitude e da frequência.`,
        },
        {
          type: "example",
          statement: r`Corda de $2$ m e $10$ g sob tração de $50$ N. Velocidade da onda?`,
          steps: [r`$\mu=0{,}005$ kg/m.`, r`$v=\sqrt{10\,000}$.`],
          answer: r`$100$ m/s`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$T=100$ N e $\mu=0{,}01$ kg/m. Velocidade?`, r`$\sqrt{T/\mu}$.`, [r`$\sqrt{10\,000}$.`], r`$100$ m/s`),
      ex(r`Tração quadruplica: velocidade?`, r`$\sqrt T$.`, [r`Dobra.`], r`Dobra`),
      ex(r`Pulso chega numa extremidade fixa. Como volta?`, r`Fixa.`, [r`Invertido.`], r`Invertido`),
      ex(r`E numa extremidade livre?`, r`Livre.`, [r`Mesmo lado.`], r`Sem inverter`),
      ex(r`Amplitude dobra: potência?`, r`$A^2$.`, [r`$4$ vezes.`], r`Quadruplica`),
    ],
    [
      ex(r`Corda de $5$ m e $0{,}2$ kg. Tração para $v=50$ m/s?`, r`$T=\mu v^2$.`, [r`$0{,}04\cdot2500$.`], r`$100$ N`),
      ex(r`Tempo para um pulso percorrer uma corda de $10$ m com $T=40$ N e $\mu=0{,}1$ kg/m.`, r`$v=20$.`, [r`$10/20$.`], r`$0{,}5$ s`),
      ex(r`Corda fina ligada a uma grossa: pulso vem da fina. O refletido inverte?`, r`Vai para mais densa.`, [r`Sim.`], r`Sim`),
      ex(r`Potência com $\mu=0{,}05$, $v=40$, $f=60$ Hz, $A=6$ mm.`, r`$\frac12\mu v\omega^2A^2$.`, [r`$0{,}5\cdot0{,}05\cdot40\cdot(377)^2\cdot3{,}6\times10^{-5}$.`], r`$\approx5{,}1$ W`),
      ex(r`Corda de aço ($\rho=7800$ kg/m³) com $1$ mm de diâmetro sob $100$ N. Velocidade?`, r`$\mu=\rho\pi r^2$.`, [r`$\mu=7800\cdot7{,}85\times10^{-7}=6{,}1\times10^{-3}$.`], r`$\approx128$ m/s`),
    ],
    [
      ex(r`Corda pendurada pelo teto (só o próprio peso). Velocidade a uma altura $y$ acima da ponta de baixo?`, r`$T=\mu gy$.`, [r`$v=\sqrt{gy}$.`], r`$v=\sqrt{gy}$`),
      ex(r`Tempo para um pulso subir toda essa corda de comprimento $L$.`, r`$\int_0^L\frac{dy}{\sqrt{gy}}$.`, [r`$\frac{2\sqrt L}{\sqrt g}$.`], r`$2\sqrt{L/g}$`),
      ex(r`Coeficientes na junção de cordas com velocidades $v_1$ e $v_2$: $\frac{A_r}{A_i}=\frac{v_2-v_1}{v_2+v_1}$. Ache-o para $\mu_2=4\mu_1$ (mesma tração).`, r`$v_2=v_1/2$.`, [r`$\frac{-v_1/2}{3v_1/2}$.`], r`$-1/3$ (refletido invertido)`),
      ex(r`Amplitude transmitida no caso anterior: $\frac{A_t}{A_i}=\frac{2v_2}{v_1+v_2}$.`, r`$v_2=v_1/2$.`, [r`$\frac{v_1}{1{,}5v_1}$.`], r`$2/3$`),
      ex(r`Verifique a conservação de energia nessa junção ($P\propto\mu vA^2$, e $\mu v=\frac Tv$).`, r`$P\propto\frac{A^2}{v}$.`, [r`Incidente: $\frac1{v_1}$. Refletida: $\frac{1/9}{v_1}$. Transmitida: $\frac{4/9}{v_1/2}=\frac{8/9}{v_1}$.`, r`$\frac19+\frac89=1$.`], r`A energia se conserva`),
    ],
    [
      ex(r`Deduza $v=\sqrt{T/\mu}$ analisando um pulso no referencial que anda com ele.`, r`Trecho curvo de raio $R$ com centrípeta.`, [r`Um pedaço $\Delta l$ no topo: força para o centro $2T\frac{\Delta l}{2R}$.`, r`$\frac{T\Delta l}{R}=\mu\Delta l\frac{v^2}{R}$.`], r`$v^2=T/\mu$`),
      ex(r`Energia de um pulso não muda ao andar. Por que a amplitude de uma onda circular na água cai com a distância?`, r`Energia espalhada num círculo.`, [r`A potência se distribui num perímetro $2\pi r$: $A^2\propto\frac1r$.`], r`$A\propto1/\sqrt r$`),
      ex(r`Corda com $\mu$ variando lentamente: como muda a amplitude de uma onda que vai para a região mais densa (mesma tração)?`, r`Potência $\propto\sqrt{\mu}A^2$ constante.`, [r`$\mu v=\sqrt{T\mu}$; então $A^2\sqrt\mu$ constante.`], r`$A\propto\mu^{-1/4}$: diminui`),
      ex(r`Dois pulsos iguais e opostos se cruzam numa corda. No instante em que se sobrepõem, a corda fica reta. Onde está a energia?`, r`Cinética.`, [r`A corda está reta, mas em movimento: toda a energia é cinética naquele instante.`], r`Toda em energia cinética`),
      ex(r`Uma corda de guitarra afinada a $330$ Hz com $\mu$ e $L$ fixos. Quanto aumentar a tração para subir um semitom ($\times1{,}0595$)?`, r`$f\propto\sqrt T$.`, [r`$1{,}0595^2=1{,}1225$.`], r`$\approx12{,}2\%$`),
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
      title: "Superposição e ondas estacionárias",
      blocks: [
        {
          type: "formula",
          title: "Soma de duas ondas iguais defasadas",
          text: r`$$y=2A\cos\frac\phi2\,\sin\left(kx-\omega t+\frac\phi2\right)$$ $\phi=0$: construtiva ($2A$). $\phi=\pi$: destrutiva ($0$).`,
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
      ex(r`Duas ondas de $3$ mm em fase se somam. Amplitude?`, r`Construtiva.`, [r`$6$ mm.`], r`$6$ mm`),
      ex(r`E em oposição de fase?`, r`Destrutiva.`, [r`Zero.`], r`Zero`),
      ex(r`Distância entre dois nós consecutivos de uma onda estacionária com $\lambda=0{,}8$ m.`, r`$\lambda/2$.`, [r`$0{,}4$.`], r`$0{,}4$ m`),
      ex(r`Corda de $1$ m com $v=200$ m/s. Fundamental?`, r`$v/2L$.`, [r`$100$.`], r`$100$ Hz`),
      ex(r`Terceiro harmônico da corda anterior.`, r`$3f_1$.`, [r`$300$.`], r`$300$ Hz`),
    ],
    [
      ex(r`Amplitude da soma de duas ondas de $A$ defasadas de $\pi/2$.`, r`$2A\cos\frac\pi4$.`, [r`$\sqrt2A$.`], r`$\sqrt2A$`),
      ex(r`Quantos nós (incluindo as pontas) no 4º harmônico de uma corda fixa?`, r`$n+1$.`, [r`$5$.`], r`$5$`),
      ex(r`Corda com $f_1=110$ Hz: para dobrar a frequência, quanto mudar a tração?`, r`$f\propto\sqrt T$.`, [r`$4$ vezes.`], r`Quadruplicar`),
      ex(r`Corda de $0{,}5$ m vibra em $f=600$ Hz com $3$ ventres. Velocidade da onda?`, r`$n=3$: $\lambda=\frac{2L}{3}$.`, [r`$\lambda=\frac13$ m; $v=600\cdot\frac13$.`], r`$200$ m/s`),
      ex(r`Harmônicos sucessivos de uma corda: $420$ Hz e $490$ Hz. Fundamental?`, r`Diferença.`, [r`$70$.`], r`$70$ Hz`),
    ],
    [
      ex(r`Corda de $L=1{,}2$ m com $\mu=2$ g/m. Tração para fundamental de $200$ Hz?`, r`$T=\mu(2Lf)^2$.`, [r`$0{,}002\cdot480^2$.`], r`$\approx461$ N`),
      ex(r`Mostre que $A\sin(kx-\omega t)+A\sin(kx+\omega t)=2A\sin kx\cos\omega t$.`, r`Soma de senos.`, [r`$\sin a+\sin b=2\sin\frac{a+b}2\cos\frac{a-b}2$.`], r`Identidade verificada`),
      ex(r`Corda vibrando no 2º harmônico: onde tocar levemente para eliminar o fundamental e manter o 2º?`, r`Nó do 2º harmônico.`, [r`No meio, onde o 2º tem nó e o 1º tem ventre.`], r`No ponto médio`),
      ex(r`Corda presa numa ponta e livre na outra (anel sem atrito). Frequências permitidas?`, r`Nó numa ponta, ventre na outra.`, [r`$L=(2n-1)\frac\lambda4$.`], r`$f=(2n-1)\frac{v}{4L}$ (só ímpares)`),
      ex(r`Duas cordas iguais com trações $100$ e $104$ N, fundamental $200$ Hz na primeira. Batimento?`, r`$f\propto\sqrt T$.`, [r`$200\sqrt{1{,}04}=203{,}96$.`], r`$\approx4$ Hz`),
    ],
    [
      ex(r`Energia de uma corda vibrando no modo $n$ com amplitude $A$.`, r`Ventre: energia cinética máxima.`, [r`$E=\frac14\mu L\omega_n^2A^2$ (média de $\sin^2kx$ é $\frac12$).`], r`$E=\frac14\mu L\omega_n^2A^2$`),
      ex(r`Corda tocada (dedilhada) no meio: quais harmônicos aparecem?`, r`O ponto médio não pode ser nó.`, [r`Harmônicos pares têm nó no meio: não são excitados.`], r`Só os ímpares`),
      ex(r`Por que a mesma nota no violão e no piano soa diferente?`, r`Timbre.`, [r`Mesma fundamental, mas intensidades diferentes dos harmônicos.`], r`Proporções diferentes dos harmônicos (timbre)`),
      ex(r`Uma corda de massa $m$ e comprimento $L$ é tensionada por um bloco $M$ pendurado; vibra com $n$ ventres. Que massa faz vibrar com $n+1$ ventres na mesma frequência?`, r`$f=\frac n{2L}\sqrt{\frac{Mg}{\mu}}$ fixo.`, [r`$n^2M=\text{constante}$.`], r`$M'=M\frac{n^2}{(n+1)^2}$`),
      ex(r`Soma de duas ondas de mesma frequência e amplitudes $A_1$, $A_2$ defasadas de $\phi$. Amplitude?`, r`Fasores.`, [r`Lei dos cossenos.`], r`$\sqrt{A_1^2+A_2^2+2A_1A_2\cos\phi}$`),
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
      title: "Som",
      blocks: [
        {
          type: "formula",
          title: "Velocidade do som",
          text: r`$$v=\sqrt{\frac B\rho},\qquad v_{gás}=\sqrt{\frac{\gamma RT}{M}}$$ No ar a $20$ °C: $343$ m/s; água: $\sim1480$ m/s; aço: $\sim5000$ m/s.`,
        },
        {
          type: "formula",
          title: "Intensidade e decibéis",
          text: r`$$I=\frac{P}{4\pi r^2},\qquad I=\frac{p_{max}^2}{2\rho v},\qquad \beta=10\log\frac{I}{I_0},\ I_0=10^{-12}\ \text{W/m}^2$$ Cada $\times10$ na intensidade soma $10$ dB; dobrar soma $3$ dB.`,
        },
        {
          type: "text",
          text: r`Audição humana: de $20$ Hz a $20$ kHz. Abaixo, infrassom; acima, ultrassom. A interferência entre duas fontes depende da diferença de caminho: construtiva se $\Delta r=n\lambda$, destrutiva se $\Delta r=(n+\frac12)\lambda$.`,
        },
        {
          type: "example",
          statement: r`Fonte de $1$ W emitindo igualmente em todas as direções. Intensidade e nível a $10$ m?`,
          steps: [r`$I=\frac{1}{4\pi\cdot100}=7{,}96\times10^{-4}$ W/m².`, r`$\beta=10\log(7{,}96\times10^8)$.`],
          answer: r`$\approx89$ dB`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Intensidade de $10^{-6}$ W/m². Nível sonoro?`, r`$10\log\frac{I}{I_0}$.`, [r`$10\log10^6$.`], r`$60$ dB`),
      ex(r`Nível de $90$ dB: intensidade?`, r`$I_0\cdot10^9$.`, [r`$10^{-3}$.`], r`$10^{-3}$ W/m²`),
      ex(r`Distância dobra (fonte pontual): intensidade?`, r`$1/r^2$.`, [r`$\frac14$.`], r`Cai para $1/4$`),
      ex(r`Duas fontes iguais em vez de uma: quantos dB a mais?`, r`$10\log2$.`, [r`$3$.`], r`$3$ dB`),
      ex(r`Faixa audível humana.`, r`Hz.`, [r`$20$ Hz a $20$ kHz.`], r`De $20$ Hz a $20$ kHz`),
    ],
    [
      ex(r`Velocidade do som na água ($B=2{,}2\times10^9$ Pa).`, r`$\sqrt{B/\rho}$.`, [r`$\sqrt{2{,}2\times10^6}$.`], r`$\approx1483$ m/s`),
      ex(r`Velocidade do som no ar a $0$ °C e a $30$ °C ($v\propto\sqrt T$, $331$ m/s a $0$ °C).`, r`$331\sqrt{303/273}$.`, [r`$331\cdot1{,}0535$.`], r`$331$ e $\approx349$ m/s`),
      ex(r`Som de $80$ dB passa para $60$ dB. Razão das intensidades?`, r`$20$ dB.`, [r`$10^2$.`], r`Cai $100$ vezes`),
      ex(r`Duas caixas de som em fase a $3{,}0$ m e $3{,}5$ m de um ouvinte; $\lambda=1$ m. Interferência?`, r`$\Delta r=0{,}5$ m $=\lambda/2$.`, [r`Destrutiva.`], r`Destrutiva`),
      ex(r`A $20$ m de uma fonte o nível é $70$ dB. E a $200$ m?`, r`$r\times10$: $I/100$.`, [r`$-20$ dB.`], r`$50$ dB`),
    ],
    [
      ex(r`Amplitude de pressão de um som de $1$ W/m² no ar ($\rho=1{,}2$, $v=343$).`, r`$p=\sqrt{2\rho vI}$.`, [r`$\sqrt{823}$.`], r`$\approx28{,}7$ Pa`),
      ex(r`Amplitude de deslocamento para $I=10^{-6}$ W/m² a $1$ kHz no ar.`, r`$I=\frac12\rho v\omega^2s^2$.`, [r`$s^2=\frac{2\cdot10^{-6}}{1{,}2\cdot343\cdot(6283)^2}=1{,}2\times10^{-16}$.`], r`$s\approx1{,}1\times10^{-8}$ m`),
      ex(r`Quantas pessoas falando a $60$ dB cada fazem $80$ dB?`, r`$+20$ dB = $\times100$.`, [r`$100$.`], r`$100$`),
      ex(r`Sonar: eco volta em $2$ s ($v=1500$ m/s). Profundidade?`, r`Ida e volta.`, [r`$\frac{1500\cdot2}{2}$.`], r`$1500$ m`),
      ex(r`Velocidade do som em hélio ($\gamma=5/3$, $M=0{,}004$) a $300$ K.`, r`$\sqrt{\gamma RT/M}$.`, [r`$\sqrt{\frac{1{,}667\cdot8{,}31\cdot300}{0{,}004}}$.`], r`$\approx1019$ m/s (por isso a voz fica fina)`),
    ],
    [
      ex(r`Duas fontes em fase separadas por $d$, ouvinte longe a um ângulo $\theta$. Condição para máximo?`, r`$\Delta r=d\sin\theta$.`, [r`$d\sin\theta=n\lambda$.`], r`$d\sin\theta=n\lambda$`),
      ex(r`Fone com cancelamento de ruído: qual o princípio?`, r`Interferência.`, [r`Gera uma onda com a mesma amplitude e fase oposta à do ruído: interferência destrutiva.`], r`Interferência destrutiva com uma onda em oposição de fase`),
      ex(r`Por que o som de um trovão distante é grave?`, r`Absorção depende da frequência.`, [r`O ar absorve mais as frequências altas; ao longe chegam principalmente as graves.`], r`O ar absorve mais os agudos`),
      ex(r`Nível de $120$ dB (limiar da dor): intensidade e amplitude de pressão no ar.`, r`$I=1$ W/m².`, [r`$p=\sqrt{2\cdot1{,}2\cdot343\cdot1}$.`], r`$1$ W/m² e $\approx29$ Pa`),
      ex(r`Uma fonte linear (estrada) espalha o som em cilindros. Como cai o nível com a distância?`, r`$I\propto1/r$.`, [r`Dobrar $r$ divide $I$ por $2$: $-3$ dB.`], r`$-3$ dB a cada vez que a distância dobra (contra $-6$ dB para fonte pontual)`),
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
      title: "Tubos e batimentos",
      blocks: [
        {
          type: "formula",
          title: "Tubos sonoros",
          text: r`$$\text{aberto nas duas pontas: } f_n=n\frac{v}{2L},\ n=1,2,3\ldots\qquad \text{fechado numa ponta: } f_n=n\frac{v}{4L},\ n=1,3,5\ldots$$ Na ponta aberta há ventre de deslocamento (nó de pressão); na fechada, nó de deslocamento.`,
        },
        {
          type: "formula",
          title: "Batimento",
          text: r`$$f_{bat}=|f_1-f_2|$$ Duas notas próximas produzem um som com volume que sobe e desce nessa frequência. É assim que se afinam instrumentos.`,
        },
        {
          type: "example",
          statement: r`Tubo fechado de $0{,}5$ m ($v=340$ m/s). Três primeiras frequências?`,
          steps: [r`$f_1=\frac{340}{2}=170$ Hz.`, r`Só ímpares: $510$ e $850$ Hz.`],
          answer: r`$170$, $510$ e $850$ Hz`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Tubo aberto de $1$ m ($v=340$). Fundamental?`, r`$v/2L$.`, [r`$170$.`], r`$170$ Hz`),
      ex(r`Tubo fechado de $1$ m. Fundamental?`, r`$v/4L$.`, [r`$85$.`], r`$85$ Hz`),
      ex(r`Diapasões de $440$ e $444$ Hz. Batimento?`, r`Diferença.`, [r`$4$.`], r`$4$ Hz`),
      ex(r`Quais harmônicos existem num tubo fechado numa ponta?`, r`Ímpares.`, [r`$1, 3, 5\ldots$`], r`Só os ímpares`),
      ex(r`Na ponta aberta de um tubo, há nó ou ventre de deslocamento?`, r`O ar se move livre.`, [r`Ventre.`], r`Ventre de deslocamento`),
    ],
    [
      ex(r`Comprimento de um tubo aberto com fundamental de $262$ Hz ($v=343$).`, r`$L=v/2f$.`, [r`$\frac{343}{524}$.`], r`$\approx0{,}65$ m`),
      ex(r`Tubo fechado com fundamental $200$ Hz: próximas duas frequências.`, r`$3f_1$, $5f_1$.`, [r`$600$ e $1000$.`], r`$600$ e $1000$ Hz`),
      ex(r`Violino desafinado bate $3$ vezes por segundo com um diapasão de $440$ Hz; apertando a corda, o batimento some. Frequência inicial?`, r`Apertar sobe a frequência.`, [r`Estava abaixo: $437$ Hz.`], r`$437$ Hz`),
      ex(r`Ressonâncias sucessivas de um tubo: $350$ e $450$ Hz. Aberto ou fechado? Fundamental?`, r`Diferença $=100$.`, [r`Aberto teria múltiplos de $100$: $350$ não é. Fechado: $2f_1=100$, $f_1=50$; $350=7\cdot50$, $450=9\cdot50$.`], r`Fechado, com fundamental $50$ Hz`),
      ex(r`Tubo de ressonância com diapasão de $512$ Hz: ressonâncias com a coluna de ar de $16{,}5$ cm e $50{,}0$ cm. Velocidade do som?`, r`Diferença $=\lambda/2$.`, [r`$\lambda=2\cdot0{,}335=0{,}67$ m.`], r`$\approx343$ m/s`),
    ],
    [
      ex(r`Mostre que a soma de $\cos2\pi f_1t$ e $\cos2\pi f_2t$ tem envoltória com frequência $|f_1-f_2|$.`, r`Soma de cossenos.`, [r`$2\cos\left(2\pi\frac{f_1-f_2}2t\right)\cos\left(2\pi\frac{f_1+f_2}2t\right)$.`, r`A intensidade depende do quadrado da envoltória, que repete com $|f_1-f_2|$.`], r`Batimento em $|f_1-f_2|$`),
      ex(r`Uma flauta (tubo aberto) toca $440$ Hz a $20$ °C. A $30$ °C, que nota toca?`, r`$f\propto v\propto\sqrt T$.`, [r`$440\sqrt{303/293}$.`], r`$\approx447$ Hz`),
      ex(r`O canal auditivo ($2{,}5$ cm, fechado pelo tímpano) ressoa em que frequência? ($v=343$)`, r`Tubo fechado.`, [r`$\frac{343}{0{,}1}$.`], r`$\approx3400$ Hz (região de maior sensibilidade)`),
      ex(r`Corda de $0{,}4$ m vibra no fundamental e excita o fundamental de um tubo fechado de $0{,}85$ m ($v=340$). Velocidade da onda na corda?`, r`$f_{tubo}=100$ Hz.`, [r`$v_c=2Lf=0{,}8\cdot100$.`], r`$80$ m/s`),
      ex(r`Dois tubos abertos de $1{,}00$ e $1{,}02$ m tocam o fundamental ($v=340$). Batimento?`, r`$\frac v{2L}$.`, [r`$170-166{,}7$.`], r`$\approx3{,}3$ Hz`),
    ],
    [
      ex(r`Correção de extremidade: num tubo aberto de raio $r$, o comprimento efetivo é $L+1{,}2r$. Efeito na fundamental de um tubo de $50$ cm e $r=2$ cm?`, r`$L_{ef}=0{,}548$ m.`, [r`$\frac{343}{1{,}096}=313$ contra $343$ Hz.`], r`Cai de $343$ para $\approx313$ Hz`),
      ex(r`Por que instrumentos de sopro afinam com a temperatura, mas os de corda quase não?`, r`O que define a velocidade da onda em cada um?`, [r`No sopro, a velocidade do som no ar muda com $T$.`, r`Na corda, depende de $T$ e $\mu$, que mudam pouco (a dilatação mexe um pouco na tração).`], r`No sopro, a frequência segue a velocidade do som, que depende da temperatura`),
      ex(r`Batimento entre o $3$º harmônico de uma nota e o $2$º de outra é usado para afinar quintas. Para $f_1=200$ Hz e $f_2=301$ Hz, qual o batimento?`, r`$3f_1$ e $2f_2$.`, [r`$600$ e $602$.`], r`$2$ Hz`),
      ex(r`Garrafa vazia soprada: tubo fechado de $25$ cm. Com água até a metade, a nota sobe quanto?`, r`$L$ cai pela metade.`, [r`Frequência dobra: uma oitava.`], r`Uma oitava (dobra a frequência)`),
      ex(r`Ressonador de Helmholtz (garrafa): $f=\frac{v}{2\pi}\sqrt{\frac{A}{VL}}$. Garrafa de $1$ L com gargalo de $2$ cm² e $5$ cm ($v=343$).`, r`Use SI.`, [r`$\sqrt{\frac{2\times10^{-4}}{10^{-3}\cdot0{,}05}}=\sqrt4=2$.`], r`$\approx109$ Hz`),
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
          type: "formula",
          title: "Fórmula do Doppler para o som",
          text: r`$$f'=f\,\frac{v\pm v_o}{v\mp v_f}$$ Sinais de cima quando **se aproximam** (frequência sobe); de baixo quando se afastam. $v$ é a velocidade do som no meio.`,
        },
        {
          type: "text",
          text: r`Se a fonte anda mais rápido que o som, as frentes de onda se acumulam num **cone de Mach** com $\sin\theta=\frac{v}{v_f}$: é o estrondo sônico.`,
        },
        {
          type: "example",
          statement: r`Ambulância com sirene de $700$ Hz a $20$ m/s ($v=340$). O que ouve um pedestre parado quando ela se aproxima e quando se afasta?`,
          steps: [r`Aproximando: $700\cdot\frac{340}{320}=743{,}75$ Hz.`, r`Afastando: $700\cdot\frac{340}{360}=661$ Hz.`],
          answer: r`$\approx744$ Hz e $\approx661$ Hz`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Uma fonte se aproxima: a frequência percebida é maior ou menor?`, r`Frentes comprimidas.`, [r`Maior.`], r`Maior`),
      ex(r`Observador a $34$ m/s indo em direção a uma fonte parada de $1000$ Hz ($v=340$).`, r`$f\frac{v+v_o}{v}$.`, [r`$1000\cdot1{,}1$.`], r`$1100$ Hz`),
      ex(r`Fonte de $1000$ Hz se afasta a $34$ m/s de um observador parado.`, r`$f\frac{v}{v+v_f}$.`, [r`$1000\cdot\frac{340}{374}$.`], r`$\approx909$ Hz`),
      ex(r`O que é o estrondo sônico?`, r`Fonte mais rápida que o som.`, [r`Frente de choque do cone de Mach.`], r`A onda de choque de algo mais rápido que o som`),
      ex(r`Se fonte e observador andam juntos, mesma velocidade, há Doppler?`, r`Velocidade relativa nula.`, [r`Não (sem vento relativo).`], r`Não`),
    ],
    [
      ex(r`Carro a $30$ m/s buzina ($400$ Hz) indo para um carro a $20$ m/s que vem em sentido oposto ($v=340$). Frequência ouvida?`, r`Ambos se aproximam.`, [r`$400\cdot\frac{360}{310}$.`], r`$\approx465$ Hz`),
      ex(r`Avião a Mach $2$. Semiângulo do cone?`, r`$\sin\theta=\frac1{2}$.`, [r`$30°$.`], r`$30°$`),
      ex(r`Morcego a $10$ m/s emite $40$ kHz para uma parede. Frequência do eco que ele ouve ($v=340$)?`, r`Parede recebe e reflete; morcego é observador indo ao encontro.`, [r`$f'=40\cdot\frac{340+10}{340-10}$.`], r`$\approx42{,}4$ kHz`),
      ex(r`Trem buzina passando: ouve-se $520$ Hz chegando e $480$ Hz indo. Velocidade do trem ($v=340$)?`, r`$\frac{520}{480}=\frac{340+v_f}{340-v_f}$.`, [r`$1{,}0833(340-v_f)=340+v_f$: $28{,}33=2{,}0833v_f$.`], r`$\approx13{,}6$ m/s`),
      ex(r`Frequência própria da buzina do trem anterior.`, r`$520=f\frac{340}{340-13{,}6}$.`, [r`$f=520\cdot\frac{326{,}4}{340}$.`], r`$\approx499$ Hz`),
    ],
    [
      ex(r`Radar de polícia (ondas a $c$): para $v\ll c$, $\Delta f\approx2f\frac vc$. Carro a $30$ m/s, radar de $24$ GHz.`, r`Dupla passagem.`, [r`$2\cdot24\times10^9\cdot10^{-7}$.`], r`$4{,}8$ kHz`),
      ex(r`Ultrassom de $5$ MHz no sangue ($1540$ m/s) refletido por hemácias a $0{,}2$ m/s se aproximando. Deslocamento de frequência?`, r`$2f\frac{v}{c_s}$.`, [r`$2\cdot5\times10^6\cdot\frac{0{,}2}{1540}$.`], r`$\approx1{,}3$ kHz`),
      ex(r`Avião a Mach $1{,}5$ voa a $8$ km de altura. Quando você ouve o estrondo, a que distância horizontal ele já está?`, r`O cone chega quando o avião já passou.`, [r`$\sin\theta=\frac{1}{1{,}5}=\frac23$, então $\tan\theta=0{,}894$.`, r`Distância horizontal quando o cone chega: $\frac{h}{\tan\theta}=\frac{8}{0{,}894}$ km.`], r`Cerca de $8{,}9$ km à frente (na horizontal)`),
      ex(r`Vento de $10$ m/s soprando da fonte para o observador, ambos parados. Há Doppler?`, r`Velocidades em relação ao ar.`, [r`Fonte e observador andam igual em relação ao ar: os fatores se cancelam.`], r`Não: a frequência não muda`),
      ex(r`Fonte em círculo: um observador no centro ouve Doppler?`, r`Velocidade radial.`, [r`A velocidade é sempre perpendicular à linha até o centro.`], r`Não`),
    ],
    [
      ex(r`Deduza $f'=f\frac{v}{v-v_f}$ para fonte se aproximando.`, r`Comprimento de onda à frente.`, [r`Num período $T$, a fonte anda $v_fT$: $\lambda'=(v-v_f)T$.`, r`$f'=\frac{v}{\lambda'}$.`], r`$f'=f\,v/(v-v_f)$`),
      ex(r`Por que o Doppler da fonte e o do observador não são simétricos para o som?`, r`Existe o meio.`, [r`O som tem um referencial privilegiado (o ar); mover a fonte muda $\lambda$, mover o observador muda a taxa com que ele cruza as frentes.`], r`O ar define um referencial: os dois efeitos são físicos diferentes`),
      ex(r`Batimento entre o som direto de um diapasão de $500$ Hz parado e seu eco numa parede que se aproxima a $1$ m/s ($v=340$).`, r`Eco: $500\frac{341}{339}$.`, [r`$502{,}95$.`], r`$\approx2{,}95$ Hz`),
      ex(r`Estrela se afastando: comprimento de onda de uma linha de $656{,}3$ nm medido como $662{,}9$ nm. Velocidade ($v\ll c$)?`, r`$\frac{\Delta\lambda}{\lambda}=\frac vc$.`, [r`$\frac{6{,}6}{656{,}3}c$.`], r`$\approx3\times10^6$ m/s`),
      ex(r`Fonte parada, observador com velocidade igual à do som, afastando-se. O que ele ouve?`, r`$f\frac{v-v_o}{v}$.`, [r`$0$.`], r`Nada: a onda nunca o alcança`),
    ],
  ],
  moreTopics: [],
};
