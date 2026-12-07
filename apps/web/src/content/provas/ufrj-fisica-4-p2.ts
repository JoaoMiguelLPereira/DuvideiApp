import type { Exam, ExamQuestion } from "./types";

/**
 * Segundas provas de Física IV da UFRJ (2025.1 e 2025.2): relatividade,
 * fóton, Compton, Bohr e função de onda. Os enunciados são os das provas; as
 * resoluções são nossas. Ainda sem os PDFs oficiais.
 *
 * Quando a conta não bate com nenhuma alternativa, a resposta não começa com
 * letra: assim nenhuma alternativa é marcada como certa na página.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

export const f4_p2_2025_2: Exam = {
  slug: "p2-2025-2",
  title: "P2",
  semester: "2025.2",
  details: "Física 4, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Um triângulo retângulo está em repouso em relação a um referencial inercial A e possui área $L^2/2$. Os lados do triângulo que são ortogonais entre si possuem o mesmo comprimento $L$, no qual um lado é paralelo ao eixo $x$ e o outro, paralelo ao eixo $y$, em relação a $A$. O referencial inercial $B$ se move com velocidade $\frac{\sqrt3c}{2}\hat x$ em relação a $A$. Determine a área desse triângulo em relação ao referencial inercial $B$.`,
      [
        r`Com $v=\frac{\sqrt3}{2}c$: $\gamma=\dfrac{1}{\sqrt{1-3/4}}=2$.`,
        r`Só o comprimento paralelo ao movimento contrai: o cateto em $x$ vira $\dfrac L\gamma=\dfrac L2$; o cateto em $y$ continua $L$.`,
        r`Área em $B$: $\dfrac12\cdot\dfrac L2\cdot L=\dfrac{L^2}4$.`,
      ],
      r`(E) $\dfrac{L^2}{4}$`,
      { options: [r`$\frac{L^2}{8}$`, r`$\frac{L^2}{2}$`, r`$L^2$`, r`$2L^2$`, r`$\frac{L^2}{4}$`] },
    ),
    q(
      "Questão 2",
      r`Em um experimento para testar o efeito fotoelétrico, usando um material cuja função trabalho é de $5{,}0\ eV$, verifica-se que a diferença de potencial entre o anodo e o catodo deve ser de $-1{,}0\ V$ para que a corrente elétrica seja nula. Qual é o momento linear dos fótons que iluminam o material?`,
      [
        r`Potencial de corte de $1{,}0\ V$: os elétrons mais rápidos saem com $K_{max}=1{,}0\ eV$.`,
        r`Energia do fóton: $E=\phi+K_{max}=5{,}0+1{,}0=6{,}0\ eV=6{,}0\times1{,}6\times10^{-19}=9{,}6\times10^{-19}\ J$.`,
        r`Momento do fóton: $p=\dfrac Ec=\dfrac{9{,}6\times10^{-19}}{3\times10^8}=3{,}2\times10^{-27}\ kg\cdot m/s$.`,
        r`Esse valor não aparece entre as alternativas; a mais próxima é (D) $4{,}0\times10^{-27}$. Confira com o gabarito oficial.`,
      ],
      r`$p=\dfrac{E}{c}\approx3{,}2\times10^{-27}\ kg\cdot m/s$ (com $E=6{,}0\ eV$). Nenhuma alternativa bate exatamente; a mais próxima é (D).`,
      {
        options: [
          r`$2\times10^{-27}\,kg\cdot\frac ms$`,
          r`$8\times10^{-27}\,kg\cdot\frac ms$`,
          r`$1{,}3\times10^{-26}\,kg\cdot\frac ms$`,
          r`$4{,}0\times10^{-27}\,kg\cdot\frac ms$`,
          r`$0{,}0\ kg\cdot\frac ms$`,
        ],
      },
    ),
    q(
      "Questão 3",
      r`Certos materiais se comportam como supercondutores em temperaturas próximas ao zero absoluto. Um valor aproximado para a energia cinética media dos elétrons nesses materiais é de $4{,}5\times10^{-22}$. Para o modelo de elétrons livres, estime o valor do comprimento de onda de De Broglie de elétrons com a dada energia cinética média.`,
      [
        r`Elétron livre, não relativístico: $p=\sqrt{2mK}$ e $\lambda=\dfrac hp=\dfrac{h}{\sqrt{2mK}}$.`,
        r`Com $K=4{,}5\times10^{-22}\ J$ (a prova não traz a unidade): $2mK=2\cdot9{,}11\times10^{-31}\cdot4{,}5\times10^{-22}=8{,}2\times10^{-52}$, e $\sqrt{2mK}=9{,}1\times10^{-26}\ kg\cdot m/s$.`,
        r`$\lambda=\dfrac{6{,}63\times10^{-34}}{9{,}1\times10^{-26}}\approx7{,}3\times10^{-9}\ m=7{,}3\ nm$.`,
        r`Esse valor não está nas alternativas. A (C), $72\ nm$, é dez vezes maior: corresponde a $K\approx4{,}5\times10^{-24}\ J$ (como $\lambda\propto1/\sqrt K$, dividir $K$ por $100$ multiplica $\lambda$ por $10$). Provavelmente é o valor pretendido.`,
      ],
      r`Com $K=4{,}5\times10^{-22}\ J$, $\lambda=\frac{h}{\sqrt{2mK}}\approx7{,}3\ nm$, que não está nas alternativas. A (C) $72\ nm$ corresponde a $K\approx4{,}5\times10^{-24}\ J$, provavelmente o valor pretendido.`,
      { options: [r`$36\ nm$`, r`$20\ nm$`, r`$72\ nm$`, r`$144\ nm$`, r`$230\ nm$`] },
    ),
    q(
      "Questão 4",
      r`Considere o modelo de Bohr para o átomo de hidrogênio, onde $n$ é o número quântico principal. Escolha a alternativa correta.`,
      [
        r`Bohr quantiza o momento angular: $L=n\hbar=\dfrac{nh}{2\pi}$, com $n=1,2,3,\dots$ Isso confirma (A) e derruba (B) e (D): $n$ é inteiro positivo e o fundamental é $n=1$.`,
        r`Os raios são $r_n=n^2a_0$, proporcionais a $n^2$, não a $n$: (C) está errada.`,
        r`As energias são $E_n=-\dfrac{13{,}6\ eV}{n^2}$, proporcionais a $\frac1{n^2}$: (E) está errada.`,
      ],
      r`(A) Os valores permitidos do momento angular são $\frac{nh}{2\pi}$.`,
      {
        options: [
          r`Os valores permitidos do momento angular são dados por $\frac{nh}{2\pi}$`,
          r`$n$ pode assumir valores negativos`,
          r`Os raios orbitais dos estados permitidos são proporcionais a $n$`,
          r`O estado fundamental é obtido para $n=0$`,
          r`Os valores permitidos para as energias são proporcionais a $n^2$`,
        ],
      },
    ),
    q(
      "Questão 5",
      r`Duas fontes de ondas eletromagnéticas idênticas irradiam na frequência $f$ quando em repouso em relação a um determinado observador inercial. As fontes se AFASTAM uma da outra, com velocidades iguais em módulo, dada por $v$, em relação a um referencial inercial. Para um observador preso a uma das fontes, qual é o comprimento de onda da radiação eletromagnética emitida pela outra fonte?`,
      [
        r`Primeiro a velocidade de uma fonte vista da outra, pela soma relativística: $u=\dfrac{2v}{1+v^2/c^2}$ (não $2v$).`,
        r`Doppler relativístico para afastamento: $\lambda'=\lambda_0\sqrt{\dfrac{1+u/c}{1-u/c}}$, com $\lambda_0=\dfrac cf$.`,
        r`Com $\beta=\frac vc$: $\dfrac{1+u/c}{1-u/c}=\dfrac{1+\beta^2+2\beta}{1+\beta^2-2\beta}=\left(\dfrac{1+\beta}{1-\beta}\right)^2$.`,
        r`A raiz cancela o quadrado: $\lambda'=\dfrac cf\cdot\dfrac{1+v/c}{1-v/c}$.`,
      ],
      r`(C) $\dfrac{c}{f}\cdot\dfrac{1+\frac vc}{1-\frac vc}$`,
      {
        options: [
          r`$\frac cf\cdot\frac{1-\frac vc}{1+\frac vc}$`,
          r`$\frac cf\cdot\sqrt{\frac{1-\frac{2v}c}{1+\frac{2v}c}}$`,
          r`$\frac cf\cdot\frac{1+\frac vc}{1-\frac vc}$`,
          r`$\frac cf\cdot\sqrt{\frac{1+\frac{2v}c}{1-\frac{2v}c}}$`,
          r`$\frac cf\sqrt{\frac{1+\frac vc}{1-\frac vc}}$`,
        ],
        pitfalls: [r`Somar as velocidades como $2v$ (Galileu): é a armadilha das alternativas com $\frac{2v}c$.`],
      },
    ),
    q(
      "Questão 6",
      r`O experimento de espalhamento Compton é realizado com radiação eletromagnética de comprimento de onda de $3$ pm. Calcula-se a diferença dos comprimentos de onda dos fótons espalhados nos ângulos $\theta=\pi$ e $\theta=\frac\pi2$ e o valor obtido é dado por:`,
      [
        r`Compton: $\lambda'=\lambda+\lambda_C(1-\cos\theta)$, com $\lambda_C=\dfrac{h}{m_ec}\approx2{,}43\ pm$.`,
        r`$\theta=\pi$: $\lambda'=3+2\lambda_C$. $\theta=\frac\pi2$: $\lambda'=3+\lambda_C$.`,
        r`A diferença é $\lambda_C\approx2{,}4\ pm$, e não depende do $\lambda$ incidente.`,
        r`O valor exato não está nas alternativas; a mais próxima é (A) $2{,}0\ pm$. Confira com o gabarito oficial.`,
      ],
      r`A diferença é $\lambda_C=\frac{h}{m_ec}\approx2{,}4\ pm$. Nenhuma alternativa bate exatamente; a mais próxima é (A) $2{,}0\ pm$.`,
      { options: [r`$2{,}0\ pm$`, r`$3{,}6\ pm$`, r`$0{,}9\ pm$`, r`$3{,}0\ pm$`, r`$0\ pm$`] },
    ),
    q(
      "Questão 7",
      r`No modelo de Bohr, os estados estacionários de um átomo de hidrogênio são associados ao número n que pode assumir apenas valores inteiros positivos ($1,\ 2,\ 3,\ \dots$). Nesse modelo, a força centrípeta $F_c$ que o elétron sente ao redor do núcleo é função de $n$ de acordo com o item`,
      [
        r`A força centrípeta é a atração elétrica: $F_c=\dfrac{ke^2}{r^2}$.`,
        r`No modelo de Bohr, $r_n=n^2a_0$.`,
        r`$F_c\propto\dfrac1{(n^2)^2}=\dfrac1{n^4}$.`,
      ],
      r`(D) $F_c\sim\frac{1}{n^4}$`,
      { options: [r`$F_c\sim\frac1{n^2}$`, r`$F_c\sim\frac1n$`, r`$F_c\sim n$`, r`$F_c\sim\frac1{n^4}$`, r`$F_c\sim n^2$`] },
    ),
    q(
      "Questão 8",
      r`No espalhamento Compton, um fóton transfere parte de sua energia e momento linear a um elétron com o qual colide. Para elétrons livres (massa $m$), os comprimentos de onda de fótons incidentes ($\lambda$) e espalhados ($\lambda'$) são relacionados ao ângulo de espalhamento $\phi$. Considerando que o fóton incidente possui energia $E$, o fóton espalhado possui energia $E'$ e que o elétron está inicialmente em repouso, determine: (a) Usando a conservação do momento linear, escreva o módulo do momento do elétron após a colisão ao quadrado ($P_e^2$), em termos de $E,E',\phi$ e da velocidade da luz $c$. (b) Escreva a equação de conservação da energia em termos dos dados do problema. (c) Mostre que $\lambda'-\lambda=\left(\frac{h}{mc}\right)(1-\cos\phi)$`,
      [
        r`**(a)** $\vec p=\vec p\,'+\vec P_e$, então $\vec P_e=\vec p-\vec p\,'$. Com $p=\frac Ec$, $p'=\frac{E'}c$ e ângulo $\phi$ entre eles (lei dos cossenos): $$P_e^2=\frac{E^2+E'^2-2EE'\cos\phi}{c^2}.$$`,
        r`**(b)** O elétron começa com $mc^2$ e termina com $\sqrt{P_e^2c^2+m^2c^4}$: $$E+mc^2=E'+\sqrt{P_e^2c^2+m^2c^4}.$$`,
        r`**(c)** Isole a raiz e eleve ao quadrado: $(E-E'+mc^2)^2=P_e^2c^2+m^2c^4$.`,
        r`Expandindo o lado esquerdo: $(E-E')^2+2(E-E')mc^2+m^2c^4$. Substituindo $P_e^2c^2$ de (a) e cancelando $m^2c^4$, $E^2$ e $E'^2$: $-2EE'+2(E-E')mc^2=-2EE'\cos\phi$.`,
        r`$(E-E')mc^2=EE'(1-\cos\phi)$. Dividindo por $EE'mc^2$: $\dfrac1{E'}-\dfrac1E=\dfrac{1-\cos\phi}{mc^2}$.`,
        r`Com $E=\frac{hc}\lambda$ e $E'=\frac{hc}{\lambda'}$: $\dfrac{\lambda'-\lambda}{hc}=\dfrac{1-\cos\phi}{mc^2}$, ou seja, $\lambda'-\lambda=\dfrac h{mc}(1-\cos\phi)$.`,
      ],
      r`(a) $P_e^2=\frac{E^2+E'^2-2EE'\cos\phi}{c^2}$. (b) $E+mc^2=E'+\sqrt{P_e^2c^2+m^2c^4}$. (c) Eliminando $P_e$: $\frac1{E'}-\frac1E=\frac{1-\cos\phi}{mc^2}$, que com $E=\frac{hc}\lambda$ dá $\lambda'-\lambda=\frac h{mc}(1-\cos\phi)$.`,
    ),
    q(
      "Questão 9",
      r`A função de onda independente do tempo de uma partícula em uma dimensão é dada por: $$\psi(x)=\begin{cases}Ae^{-2x}, & x\ge0\\ Ae^{2x}, & x<0\end{cases}$$ Com $A>0$ e os valores de $x$ dados em nanômetros. 1. Determine o valor de A para que a função seja normalizada. 2. Qual a probabilidade $P_b$ de encontrar essa partícula na região $0<x<L$, onde $L$ é uma distância dada. 3. Qual a probabilidade $P_c$ de encontrar essa partícula à esquerda da origem do eixo $x$? (Sugestão: use argumentos de simetria).`,
      [
        r`A função é $\psi=Ae^{-2|x|}$, par.`,
        r`**1.** $\displaystyle\int_{-\infty}^{\infty}|\psi|^2dx=2A^2\int_0^\infty e^{-4x}dx=2A^2\cdot\frac14=\frac{A^2}2=1$, então $A=\sqrt2\ nm^{-1/2}$.`,
        r`**2.** $P_b=\displaystyle\int_0^L2e^{-4x}dx=\frac{1-e^{-4L}}{2}$, com $L$ em nm.`,
        r`**3.** $|\psi|^2$ é simétrica em torno de $0$: metade da probabilidade fica de cada lado. $P_c=\frac12$.`,
      ],
      r`1. $A=\sqrt2\ nm^{-1/2}$. 2. $P_b=\frac{1-e^{-4L}}{2}$ ($L$ em nm). 3. $P_c=\frac12$.`,
    ),
  ],
};

export const f4_p2_2025_1: Exam = {
  slug: "p2-2025-1",
  title: "P2",
  semester: "2025.1",
  details: "Física 4, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`A estrela mais próxima do Sol está aproximadamente a $4$ anos-luz da Terra. Um astronauta viaja até ela com velocidade constante $v=0{,}8c$, segundo os observadores na Terra. Qual é a distância entre a Terra e a estrela para o astronauta?`,
      [
        r`Para o astronauta, a distância Terra–estrela está em movimento e contrai: $L=\dfrac{L_0}\gamma=L_0\sqrt{1-v^2/c^2}$.`,
        r`$\sqrt{1-0{,}64}=0{,}6$, então $L=4\cdot0{,}6=2{,}4$ anos-luz.`,
      ],
      r`(B) $2{,}4$ anos-luz`,
      { options: [r`$4$ anos-luz`, r`$2{,}4$ anos-luz`, r`$3{,}2$ anos-luz`, r`$2$ anos-luz`, r`$6{,}3$ anos-luz`] },
    ),
    q(
      "Questão 2",
      r`Um átomo de hidrogênio está em um estado com energia $E=-3{,}4\ eV$. De acordo com o modelo de Bohr, qual é o valor do momento angular do elétron?`,
      [
        r`$E_n=-\dfrac{13{,}6}{n^2}\ eV=-3{,}4\ eV\Rightarrow n^2=4\Rightarrow n=2$.`,
        r`Bohr: $L=n\hbar=2\hbar$.`,
      ],
      r`(B) $2\hbar$`,
      { options: [r`$\hbar$`, r`$2\hbar$`, r`$3\hbar$`, r`$\frac23\hbar$`, r`$4\hbar$`, r`$5\hbar$`] },
    ),
    q(
      "Questão 3",
      r`Num espalhamento Compton de um fóton por uma partícula livre em repouso, o fóton é espalhado de $180^\circ$, perdendo metade de sua energia inicial. Considere a massa de repouso da partícula livre dada por $m$. Qual o comprimento de onda $\lambda$ do fóton incidente e o momento da partícula após a colisão?`,
      [
        r`Perder metade da energia significa $\lambda'=2\lambda$, ou seja, $\lambda'-\lambda=\lambda$.`,
        r`Compton a $180^\circ$: $\lambda'-\lambda=\dfrac h{mc}(1-\cos180^\circ)=\dfrac{2h}{mc}$. Logo $\lambda=\dfrac{2h}{mc}$.`,
        r`Momento do fóton incidente: $p=\dfrac h\lambda=\dfrac{mc}2$; o espalhado volta com $p'=\dfrac{mc}4$ no sentido oposto.`,
        r`Conservação: $p=-p'+p_e\Rightarrow p_e=\dfrac{mc}2+\dfrac{mc}4=\dfrac{3mc}4$.`,
      ],
      r`(A) $\lambda=\dfrac{2h}{mc}$ e $p=\dfrac{3mc}{4}$`,
      {
        options: [
          r`$\lambda=\frac{2h}{mc}$ e $p=\frac{3mc}4$`,
          r`$\lambda=\frac{h}{mc}$ e $p=\frac{4mc}3$`,
          r`$\lambda=\frac{2h}{mc}$ e $p=\frac{4mc}5$`,
          r`$\lambda=\frac{h}{mc}$ e $p=\frac{3mc}5$`,
          r`$\lambda=\frac{h}{mc}$ e $p=\frac{3mc}4$`,
        ],
        pitfalls: [r`Subtrair os momentos: o fóton volta (180°), então o elétron leva $p+p'$.`],
      },
    ),
    q(
      "Questão 4",
      r`Duas fontes de ondas eletromagnéticas idênticas irradiam na frequência $f_0$ quando em repouso. As fontes se movem uma em direção a outra, com velocidades iguais em modulo ($v$), em relação a um referencial inercial. Para um observador localizado em uma das fontes, qual é a frequência da radiação emitida pela outra fonte?`,
      [
        r`Velocidade relativa (soma relativística): $u=\dfrac{2v}{1+v^2/c^2}$.`,
        r`Doppler de aproximação: $f=f_0\sqrt{\dfrac{1+u/c}{1-u/c}}$.`,
        r`Com $\beta=\frac vc$: $\dfrac{1+u/c}{1-u/c}=\left(\dfrac{1+\beta}{1-\beta}\right)^2$, então $f=f_0\dfrac{1+v/c}{1-v/c}$.`,
      ],
      r`(A) $\dfrac{1+\frac vc}{1-\frac vc}f_0$`,
      {
        options: [
          r`$\frac{1+\frac vc}{1-\frac vc}f_0$`,
          r`$\sqrt{\frac{1-\frac vc}{1+\frac vc}}f_0$`,
          r`$\left(1-\frac vc\right)f_0$`,
          r`$\sqrt{\frac{1+\frac vc}{1-\frac vc}}f_0$`,
          r`$\frac{1-\frac vc}{1+\frac vc}f_0$`,
        ],
        pitfalls: [r`Usar $v$ em vez da velocidade relativa: daria a (D), que vale para uma fonte só se movendo.`],
      },
    ),
    q(
      "Questão 5",
      r`Uma régua está em repouso em um dado referencial inercial $(S)$. Para um observador que se move com velocidade $\vec v=-v\hat x$ em relação ao dado referencial inercial, a régua tem comprimento $l$ e está posicionada de tal forma que faz um ângulo $\theta'$ com seu eixo $x'$. Qual o ângulo $\theta$ entre a régua e o eixo $x$ observado por um observador no referencial $S$? Considere $\gamma=\frac{1}{\sqrt{1-(v/c)^2}}$.`,
      [
        r`Para o observador em movimento ($S'$), a régua se move em $x$ e sua projeção em $x$ está contraída: $\Delta x'=\dfrac{\Delta x}{\gamma}$. A projeção em $y$ não muda: $\Delta y'=\Delta y$.`,
        r`Em $S$ (repouso da régua): $\tan\theta=\dfrac{\Delta y}{\Delta x}=\dfrac{\Delta y'}{\gamma\,\Delta x'}=\dfrac{\tan\theta'}{\gamma}$.`,
        r`Em $S$ o ângulo é menor: a régua parece "deitar" quando vista sem contração.`,
      ],
      r`(A) $\theta=\arctan\left[\dfrac{\tan\theta'}{\gamma}\right]$`,
      {
        options: [
          r`$\arctan\left[\frac{\tan(\theta')}{\gamma}\right]$`,
          r`$\gamma\tan\theta'$`,
          r`$\arctan\left[\gamma\tan\theta'\right]$`,
          r`$\frac{1}{\gamma\tan\theta'}$`,
          r`$\theta'$`,
        ],
      },
    ),
    q(
      "Questão 6",
      r`A função de onda do estado fundamental de uma partícula numa caixa unidimensional com paredes intransponíveis é dada por $\psi(x)=\sqrt{\frac2L}\sin\left(\frac{\pi x}{L}\right)$, para $0<x<L$ e nula em qualquer outra região. A probabilidade de a partícula ser encontrada entre $x=0$ e $x=\frac L4$ está compreendida em quais dos intervalos abaixo?`,
      [
        r`$P=\displaystyle\int_0^{L/4}\frac2L\sen^2\frac{\pi x}L\,dx$. Use $\sen^2u=\frac{1-\cos2u}2$.`,
        r`$P=\left[\dfrac xL-\dfrac{1}{2\pi}\sen\dfrac{2\pi x}{L}\right]_0^{L/4}=\dfrac14-\dfrac1{2\pi}\approx0{,}25-0{,}16=0{,}09$.`,
        r`Cerca de $9\%$: menos que $\frac14$, porque perto da parede a densidade é pequena.`,
      ],
      r`(A) $0\%$ e $15\%$ ($P=\frac14-\frac1{2\pi}\approx9\%$)`,
      {
        options: [
          r`$0\%$ e $15\%$`,
          r`$20\%$ e $35\%$`,
          r`$40\%$ e $55\%$`,
          r`$60\%$ e $75\%$`,
          r`$85\%$ e $100\%$`,
        ],
      },
    ),
    q(
      "Questão 7",
      r`Quando um material condutor é iluminado com luz de frequência inferior a $2\times10^{15}\,Hz$, não se observa o efeito fotoelétrico. Determine o comprimento de onda da luz que ilumina esse mesmo material condutor quando o potencial de corte vale $12V$.`,
      [
        r`A frequência de corte dá a função trabalho: $\phi=hf_0=4{,}14\times10^{-15}\ eV\cdot s\times2\times10^{15}\ Hz\approx8{,}3\ eV$.`,
        r`Com potencial de corte $12\ V$: $E=\phi+eV_0\approx8{,}3+12=20{,}3\ eV$.`,
        r`$\lambda=\dfrac{hc}{E}=\dfrac{1240\ eV\cdot nm}{20{,}3\ eV}\approx61\ nm$.`,
        r`$61\ nm$ não está nas alternativas (fica entre (A) $50$ e (B) $75\ nm$). Se a frequência de corte fosse $2\times10^{14}\ Hz$, daria $\phi\approx0{,}83\ eV$ e $\lambda\approx97\ nm$, perto da (E). Confira com o gabarito oficial.`,
      ],
      r`$\lambda=\frac{hc}{hf_0+eV_0}\approx61\ nm$, que não está entre as alternativas. Com frequência de corte $2\times10^{14}\ Hz$ daria $\approx97\ nm$, perto da (E) $100\ nm$.`,
      { options: [r`$50\ nm$`, r`$75\ nm$`, r`$150\ nm$`, r`$180\ nm$`, r`$100\ nm$`] },
    ),
  ],
};

export const f4_p2_2024_2_a: Exam = {
  slug: "p2-2024-2",
  title: "P2",
  semester: "2024.2",
  details: "Física 4, Segunda Prova, Versão A",
  questions: [
    q(
      "Questão 1",
      r`Considere o modelo de Bohr para o átomo de hidrogênio, onde $n$ é o número quântico principal. Qual opção indica corretamente o raio orbital e a energia do estado fundamental?`,
      [
        r`Bohr: $r_n=\dfrac{\epsilon_0h^2}{\pi me^2}n^2$ e $E_n=-\dfrac{me^4}{8\epsilon_0^2h^2}\cdot\dfrac1{n^2}$.`,
        r`No fundamental, $n=1$: $r_1=\dfrac{\epsilon_0h^2}{\pi me^2}\approx0{,}053\ nm$ e $E_1=-\dfrac{me^4}{8\epsilon_0^2h^2}\approx-13{,}6\ eV$.`,
      ],
      r`(E) $r=\dfrac{h^2\epsilon_0}{\pi me^2}$ e $E=-\dfrac{me^4}{8\epsilon_0^2h^2}$`,
      {
        options: [
          r`$r=\frac{4h^2\epsilon_0}{\pi me^2}$ e $E=-\frac{me^4}{8\epsilon_0^2h^2}$`,
          r`$r=\frac{2h^2\epsilon_0}{\pi me^2}$ e $E=-2\frac{me^4}{8\epsilon_0^2h^2}$`,
          r`$r=\frac{h^2\epsilon_0}{16\pi me^2}$ e $E=-\frac{4me^4}{8\epsilon_0^2h^2}$`,
          r`$r=\frac{h^2\epsilon_0}{4\pi me^2}$ e $E=-\frac{4me^4}{4\epsilon_0^2h^2}$`,
          r`$r=\frac{h^2\epsilon_0}{\pi me^2}$ e $E=-\frac{me^4}{8\epsilon_0^2h^2}$`,
        ],
      },
    ),
    q(
      "Questão 2",
      r`Em uma experiência de efeito fotoelétrico, uma superfície metálica é bombardeada por fótons com energia de $9\ eV$ e a energia cinética máxima observada dos fotoelétrons é $5\ eV$. Qual é a energia máxima dos fotoelétrons quando se dobra o comprimento de onda dos fótons incidentes?`,
      [
        r`Função trabalho: $\phi=E-K_{max}=9-5=4\ eV$.`,
        r`Dobrar $\lambda$ divide a energia do fóton por $2$: $E'=\frac{hc}{2\lambda}=4{,}5\ eV$.`,
        r`$K'_{max}=4{,}5-4=0{,}5\ eV$ (ainda acima do limiar, então há emissão).`,
      ],
      r`(A) $0{,}5\ eV$`,
      { options: [r`$0{,}5\ eV$`, r`$15\ eV$`, r`$6{,}5\ eV$`, r`$4{,}5\ eV$`, r`$0{,}0\ eV$`] },
    ),
    q(
      "Questão 3",
      r`A hidrelétrica de Itaipu possui unidades geradoras de energia elétrica com potência instalada de $14\ GW$. Qual o número máximo $N$ de pares elétron-pósitron seriam gerados em $2$ segundos, se toda energia elétrica gerada por Itaipu fosse utilizada apenas para essa finalidade?`,
      [
        r`Energia em $2\ s$: $14\times10^9\cdot2=2{,}8\times10^{10}\ J$.`,
        r`Cada par custa no mínimo a energia de repouso das duas partículas: $2m_ec^2=1{,}022\ MeV\approx1{,}64\times10^{-13}\ J$.`,
        r`$N=\dfrac{2{,}8\times10^{10}}{1{,}64\times10^{-13}}\approx1{,}7\times10^{23}$.`,
      ],
      r`(E) $10^{23}<N\le10^{24}$ ($N\approx1{,}7\times10^{23}$)`,
      {
        options: [
          r`$10^{19}<N\le10^{20}$`,
          r`$10^{20}<N\le10^{21}$`,
          r`$10^{21}<N\le10^{22}$`,
          r`$10^{22}<N\le10^{23}$`,
          r`$10^{23}<N\le10^{24}$`,
        ],
      },
    ),
    q(
      "Questão 4",
      r`Um observador parado em relação a um referencial inercial mede o comprimento de um buraco no chão, em repouso em relação ao dado referencial, e obtém o valor de $200\ m$. O observador também mede o comprimento de uma nave espacial que está em movimento retilíneo uniforme em relação ao referencial inercial, obtendo o valor de $50\ m$. Qual deve ser a velocidade da nave, em relação ao observador, para que a nave tenha o mesmo comprimento do buraco, do ponto de vista de um passageiro em repouso em relação nave? Considere que os comprimentos da nave e do buraco sejam medidos paralelamente à velocidade da nave.`,
      [
        r`Para o passageiro, a nave tem seu comprimento próprio: $50\gamma$ (o observador mediu a nave contraída). O buraco se move e aparece contraído: $\dfrac{200}{\gamma}$.`,
        r`Iguais: $50\gamma=\dfrac{200}\gamma\Rightarrow\gamma^2=4\Rightarrow\gamma=2$.`,
        r`$v=c\sqrt{1-\frac14}=\dfrac{\sqrt3}{2}c\approx0{,}87c$.`,
      ],
      r`(E) $0{,}8c<v\le0{,}9c$ ($v=\frac{\sqrt3}2c\approx0{,}87c$)`,
      {
        options: [
          r`$0{,}4c<v\le0{,}5c$`,
          r`$0{,}5c<v\le0{,}6c$`,
          r`$0{,}6c<v\le0{,}7c$`,
          r`$0{,}7c<v\le0{,}8c$`,
          r`$0{,}8c<v\le0{,}9c$`,
          r`$0{,}9c<v<c$`,
        ],
        pitfalls: [r`Achar que $50\ m$ é o comprimento próprio da nave: ele foi medido pelo observador, para quem a nave se move.`],
      },
    ),
    q(
      "Questão 5",
      r`Em um acelerador de partícula, uma partícula de massa de repouso $m_0$ é acelerada até ter sua energia cinética igual a $7$ vezes a sua energia de repouso. Qual expressão corresponde ao modulo do momento linear relativístico dessa partícula e sua energia total?`,
      [
        r`Energia total: $E=K+m_0c^2=7m_0c^2+m_0c^2=8m_0c^2$.`,
        r`$E^2=p^2c^2+m_0^2c^4\Rightarrow p^2c^2=(64-1)m_0^2c^4$, então $p=\sqrt{63}\,m_0c=3\sqrt7\,m_0c$.`,
      ],
      r`(A) $p=\sqrt{63}\,m_0c$ (e $E=8m_0c^2$)`,
      {
        options: [
          r`$p=\sqrt{63}m_oc$`,
          r`$p=2\sqrt7m_oc$`,
          r`$p=m_oc$`,
          r`$p=7\sqrt3m_oc$`,
          r`$p=8m_oc$`,
        ],
      },
    ),
    q(
      "Questão 6",
      r`Uma partícula de massa $m$ está confinada em uma região unidimensional do espaço. A energia potencial é dada por $U(x)=+\infty$ para $x\le0$ e $x\ge L$, e $U(x)=U_0$ para $0<x<L$. Qual das opções corresponde aos níveis de energia da partícula na região $0<x<L$?`,
      [
        r`É um poço infinito com o fundo deslocado para $U_0$. Dentro, $-\frac{\hbar^2}{2m}\psi''=(E-U_0)\psi$: mesma equação da caixa com $E$ trocado por $E-U_0$.`,
        r`$E-U_0=\dfrac{h^2}{8mL^2}n^2$, então $E=U_0+\dfrac{h^2}{8mL^2}n^2$.`,
      ],
      r`(C) $E=U_0+\dfrac{h^2}{8mL^2}n^2$`,
      {
        options: [
          r`$E=\frac{h^2}{8mL^2}n^2$`,
          r`$E=U_0-\frac{h^2}{8mL^2}n^2$`,
          r`$E=U_0+\frac{h^2}{8mL^2}n^2$`,
          r`$E=-\frac{h^2}{8mL^2}n^2$`,
          r`$E=\frac{h^2}{16mL^2}n$`,
        ],
      },
    ),
    q(
      "Questão 7",
      r`Em um determinado sistema quântico, os níveis de energia de um elétron são dados pela expressão $E_n=\hbar\omega_0\left(n+\frac12\right)$, com $n$ assumindo o valor dos números naturais $0,1,2,\ etc$. Qual deve ser o comprimento de onda $\lambda$ de um fóton incidente para elétron efetuar uma transição do estado fundamental para o $3^\circ$ nível excitado?`,
      [
        r`O fundamental é $n=0$; o 3º nível excitado é $n=3$. $\Delta E=\hbar\omega_0(3+\frac12)-\hbar\omega_0\cdot\frac12=3\hbar\omega_0$.`,
        r`$\lambda=\dfrac{hc}{\Delta E}=\dfrac{2\pi\hbar c}{3\hbar\omega_0}=\dfrac{2\pi c}{3\omega_0}\approx0{,}67\,\dfrac{\pi c}{\omega_0}$.`,
        r`Está entre $0{,}5\pi c/\omega_0$ e $\pi c/\omega_0$.`,
      ],
      r`(B) $0{,}5\pi c/\omega_0<\lambda\le\pi c/\omega_0$ ($\lambda=\frac{2\pi c}{3\omega_0}$)`,
      {
        options: [
          r`$0<\lambda\le\frac{0{,}5\pi c}{\omega_0}$`,
          r`$0{,}5\pi c/\omega_0<\lambda\le\frac{\pi c}{\omega_0}$`,
          r`$\pi c/\omega_0<\lambda\le\frac{1{,}5c}{\omega_0}$`,
          r`$1{,}5\pi c/\omega_0<\lambda\le\frac{2{,}0c}{\omega_0}$`,
          r`$2{,}0\pi c/\omega_0<\lambda\le\frac{2{,}5c}{\omega_0}$`,
        ],
        pitfalls: [r`Contar o 3º excitado como $n=3$ a partir de $n=1$: aqui o fundamental é $n=0$.`],
      },
    ),
    q(
      "Questão 8",
      r`Num espalhamento Compton de um fóton por uma partícula livre em repouso, o fóton é espalhado de $180^\circ$, perdendo metade de sua energia inicial. Considere a massa de repouso da partícula livre dada por $m$. Em função dos dados do enunciado e de constantes fundamentais, calcule o que se pede. 1. Determine o comprimento de onda $\lambda$ do fóton incidente. 2. Determine a energia do fóton incidente. 3. Determine a energia cinética da partícula de massa $m$ após a colisão.`,
      [
        r`**1.** Metade da energia: $\lambda'=2\lambda$. Compton a $180^\circ$: $\lambda'-\lambda=\frac{2h}{mc}$. Logo $\lambda=\dfrac{2h}{mc}$.`,
        r`**2.** $E=\dfrac{hc}\lambda=\dfrac{mc^2}{2}$.`,
        r`**3.** A partícula leva a energia que o fóton perdeu: $K=E-E'=\dfrac E2=\dfrac{mc^2}{4}$.`,
      ],
      r`1. $\lambda=\frac{2h}{mc}$. 2. $E=\frac{mc^2}2$. 3. $K=\frac{mc^2}4$.`,
    ),
    q(
      "Questão 9",
      r`Considere um sistema quântico composto de uma partícula de massa $m$ sujeita ao potencial do poço quadrado infinito (partícula em uma caixa) de comprimento $L$, em um espaço unidimensional. Em função dos dados do problema e de constantes fundamentais, determine, justificando suas respostas: 1. O modulo da velocidade da partícula quando essa ocupa o terceiro estado excitado 2. O valor da energia total da partícula quando essa possui a função de onde $\psi(x)=\sqrt{\frac2L}\sin\left(\frac{5\pi x}{L}\right)$ 3. A qual estado excitado corresponde a função de onda $\psi(x)$?`,
      [
        r`Na caixa, $E_n=\dfrac{n^2h^2}{8mL^2}$ e $p_n=\dfrac{nh}{2L}$ (de $\lambda_n=\frac{2L}n$), com $n=1$ no fundamental.`,
        r`**1.** 3º excitado: $n=4$. $p=\dfrac{4h}{2L}=\dfrac{2h}{L}$, então $v=\dfrac pm=\dfrac{2h}{mL}$.`,
        r`**2.** $\sen\frac{5\pi x}L$ é $n=5$: $E_5=\dfrac{25h^2}{8mL^2}$.`,
        r`**3.** $n=5$ é o **4º estado excitado** (o fundamental é $n=1$).`,
      ],
      r`1. $v=\frac{2h}{mL}$. 2. $E=\frac{25h^2}{8mL^2}$. 3. É o 4º estado excitado ($n=5$).`,
    ),
  ],
};

export const f4_p2_2024_1_a: Exam = {
  slug: "p2-2024-1",
  title: "P2",
  semester: "2024.1",
  details: "Física 4, Segunda Prova, Versão A",
  questions: [
    q(
      "Questão 1",
      r`Uma nave espacial que se afasta da Terra com velocidade de $0{,}80c$ dispara um míssil na direção e sentido de seu movimento. A velocidade do míssil é $0{,}60c$ relativamente à nave. Qual é o módulo da velocidade $v_m$ do míssil medida por um observador na Terra?`,
      [
        r`Soma relativística: $v_m=\dfrac{u+v}{1+uv/c^2}=\dfrac{0{,}6c+0{,}8c}{1+0{,}48}=\dfrac{1{,}4}{1{,}48}c\approx0{,}946c$.`,
      ],
      r`(D) $0{,}9c\le v_m<c$ ($v_m\approx0{,}946c$)`,
      {
        options: [
          r`$0{,}6c\le v_m<0{,}7c$`,
          r`$0{,}7c\le v_m<0{,}8c$`,
          r`$0{,}5c\le v_m<0{,}6c$`,
          r`$0{,}9c\le v_m<c$`,
          r`$0{,}8c\le v_m<0{,}9c$`,
        ],
      },
    ),
    q(
      "Questão 2",
      r`De acordo com o modelo de Bohr para o átomo de hidrogênio, os comprimentos de onda dos fótons emitidos são determinados pelos saltos quânticos dos elétrons em suas órbitas estacionárias. Sendo $n_f=l$ e $n_i=u$ os níveis quânticos dos estados final e inicial do elétron, respectivamente, qual é o comprimento de onda do fóton emitido com energia máxima na série de Balmer ($l=2$)? ($E_1$ é energia do estado fundamental do átomo de hidrogênio).`,
      [
        r`Na série de Balmer o elétron cai para $n=2$. A maior energia vem do salto mais longo, de $u\to\infty$.`,
        r`$E=E_\infty-E_2=0-\dfrac{E_1}{4}=\dfrac{|E_1|}4$.`,
        r`$\lambda=\dfrac{hc}E=\dfrac{4hc}{|E_1|}$.`,
      ],
      r`(A) $4hc/|E_1|$`,
      { options: [r`$4hc/|E_1|$`, r`$9hc/|E_1|$`, r`$16hc/|E_1|$`, r`$2hc/|E_1|$`, r`$3hc/|E_1|$`] },
    ),
    q(
      "Questão 3",
      r`Num acelerador de partículas, um elétron é acelerado até atingir a energia cinética de $9E_0$, onde $E_0=m_ec^2$ é a energia de repouso do elétron. O módulo da velocidade $v_e$ do elétron, em termos da velocidade da luz é dado por:`,
      [
        r`$E=K+E_0=10E_0=\gamma E_0$, então $\gamma=10$.`,
        r`$v_e=c\sqrt{1-\frac1{\gamma^2}}=c\sqrt{0{,}99}\approx0{,}995c$.`,
      ],
      r`(B) $0{,}95c\le v_e<c$ ($v_e\approx0{,}995c$)`,
      {
        options: [
          r`$0{,}80c\le v_e<0{,}85c$`,
          r`$0{,}95c\le v_e<c$`,
          r`$0{,}85c\le v_e<0{,}90c$`,
          r`$0{,}90c\le v_e<0{,}95c$`,
          r`$0{,}75c\le v_e<0{,}80c$`,
        ],
      },
    ),
    q(
      "Questão 4",
      r`Uma fonte de radiação eletromagnética move-se na direção radial em relação a você. A frequência que você mede para a radiação é $3/2$ vezes a frequência medida no referencial de repouso da fonte. A fonte está se aproximando ou afastando de você? Qual o valor da velocidade $v_f$ da fonte?`,
      [
        r`A frequência medida é **maior** que a própria: a fonte está se **aproximando**.`,
        r`$\sqrt{\dfrac{1+\beta}{1-\beta}}=\dfrac32\Rightarrow\dfrac{1+\beta}{1-\beta}=\dfrac94\Rightarrow4+4\beta=9-9\beta\Rightarrow\beta=\dfrac5{13}\approx0{,}38$.`,
      ],
      r`(C) aproximando, com $0{,}3c\le v_f<0{,}5c$ ($v_f=\frac5{13}c\approx0{,}38c$)`,
      {
        options: [
          r`aproximando tal que $0{,}1c\le v_f<0{,}3c$`,
          r`aproximando tal que $0{,}5c\le v_f<0{,}7c$`,
          r`aproximando tal que $0{,}3c\le v_f<0{,}5c$`,
          r`afastando tal que $0{,}1c\le v_f<0{,}3c$`,
          r`afastando tal que $0{,}5c\le v_f<0{,}7c$`,
          r`afastando tal que $0{,}3c\le v_f<0{,}5c$`,
        ],
      },
    ),
    q(
      "Questão 5",
      r`Um feixe de raios X com frequência igual a $1{,}5\times10^{19}\ Hz$ é espalhado por elétrons que podem ser considerados em repouso num alvo de carbono. O feixe espalhado é detectado num ângulo de $60^\circ$ em relação ao feixe incidente. Qual das alternativas abaixo corresponde à porcentagem da energia do fóton incidente que é transferida para o elétron?`,
      [
        r`$\lambda=\dfrac cf=\dfrac{3\times10^8}{1{,}5\times10^{19}}=2{,}0\times10^{-11}\ m=20\ pm$.`,
        r`Compton a $60^\circ$: $\Delta\lambda=\lambda_C(1-\cos60^\circ)=2{,}43\cdot0{,}5\approx1{,}21\ pm$, então $\lambda'\approx21{,}2\ pm$.`,
        r`Fração transferida: $\dfrac{E-E'}{E}=1-\dfrac{\lambda}{\lambda'}=\dfrac{\Delta\lambda}{\lambda'}=\dfrac{1{,}21}{21{,}2}\approx5{,}7\%$.`,
        r`Isso fica abaixo de $10\%$, fora das alternativas (a) a (d). A alternativa (e) aparece sem texto na prova; provavelmente era a faixa abaixo de $10\%$.`,
      ],
      r`Cerca de $5{,}7\%$ da energia vai para o elétron: fora das faixas (a) a (d). A (e), sem texto na prova, provavelmente era "menos de 10%".`,
      {
        options: [
          r`entre 10% e 20%`,
          r`entre 30% e 40%`,
          r`entre 40% e 50%`,
          r`entre 20% e 30%`,
          r`(sem texto na prova)`,
        ],
      },
    ),
    q(
      "Questão 6",
      r`A luz solar pode ejetar elétrons da superfície de um satélite em órbita, carregando-o. Os projetistas de satélites procuram minimizar esse efeito através de revestimentos especiais. Suponha que um satélite seja revestido de platina, um metal com uma função trabalho muito elevada ($\phi=8{,}5\times10^{-19}\ J$). Qual é o maior comprimento de onda da luz solar que é capaz de ejetar elétrons de uma superfície revestida com platina?`,
      [
        r`No limiar, toda a energia do fóton vai para a função trabalho: $\dfrac{hc}{\lambda_{max}}=\phi$.`,
        r`$\lambda_{max}=\dfrac{hc}\phi=\dfrac{6{,}63\times10^{-34}\cdot3\times10^8}{8{,}5\times10^{-19}}\approx2{,}34\times10^{-7}\ m=234\ nm$.`,
      ],
      r`(B) entre 200 nm e 300 nm ($\lambda_{max}\approx234\ nm$)`,
      {
        options: [
          r`entre 100nm e 200nm`,
          r`entre 200nm e 300nm`,
          r`entre 300nm e 400nm`,
          r`entre 400nm e 500nm`,
          r`entre 500nm e 600nm`,
        ],
      },
    ),
    q(
      "Questão 7",
      r`Avalie as afirmativas abaixo e diga se são verdadeiras V, ou falsas F. Todas as respostas devem apresentar justificativas. (a) Um observador na Terra verifica que uma régua que se move em relação a ele faz um ângulo de $30^o$ com a horizontal (eixo x). Se a régua se move na direção vertical (eixo y) com velocidade $3c/5$, para um observador no referencial da régua o ângulo que ela faz com a horizontal é maior que $30^o$. (b) No efeito fotoelétrico define-se o potencial de corte, $V_0$, como o módulo do potencial entre o ânodo e o cátodo capaz de impedir que os elétrons mais energéticos sejam ejetados. $V_0$ depende linearmente da intensidade da luz incidente.`,
      [
        r`**(a)** Com $v=\frac35c$, $\gamma=\frac54$. Para a Terra, a projeção vertical (paralela ao movimento) está contraída: $\Delta y_{Terra}=\frac{\Delta y_0}{\gamma}$; a horizontal não muda.`,
        r`No referencial da régua: $\tan\theta_0=\dfrac{\Delta y_0}{\Delta x}=\gamma\tan30^\circ=\dfrac54\cdot\dfrac{1}{\sqrt3}\approx0{,}72$, então $\theta_0\approx36^\circ>30^\circ$. **Verdadeira.**`,
        r`**(b)** $eV_0=K_{max}=hf-\phi$: o potencial de corte depende da **frequência**, não da intensidade. Mais intensidade só aumenta o número de elétrons (a corrente). **Falsa.**`,
      ],
      r`(a) V: no referencial da régua, $\tan\theta_0=\gamma\tan30^\circ$, dando $\approx36^\circ$. (b) F: $eV_0=hf-\phi$ não depende da intensidade.`,
    ),
    q(
      "Questão 8",
      r`Dois prótons, cada um com uma massa de repouso $m_p$, estão se deslocando inicialmente com velocidades de mesmo módulo e em sentidos opostos. Após colidirem, os prótons continuam a existir e uma partícula $\eta_0$ é criada. A massa de repouso da nova partícula é $m_{\eta_0}=m_p/2$. Se os dois prótons e a partícula $\eta_0$ encontram-se em repouso após a colisão, encontre em função dos dados da questão: (a) Qual é o módulo do momento inicial P de cada próton? (b) Qual é a razão $r$ entre a energia da partícula $\eta_0$ e a energia inicial dos dois prótons?`,
      [
        r`O momento total é zero antes e depois. A energia se conserva: $2E_p=2m_pc^2+\dfrac{m_p}2c^2=\dfrac52m_pc^2$, então cada próton tinha $E_p=\dfrac54m_pc^2$.`,
        r`**(a)** $P^2c^2=E_p^2-m_p^2c^4=\left(\dfrac{25}{16}-1\right)m_p^2c^4=\dfrac9{16}m_p^2c^4$, logo $P=\dfrac34m_pc$.`,
        r`**(b)** $r=\dfrac{m_{\eta_0}c^2}{2E_p}=\dfrac{\frac12m_pc^2}{\frac52m_pc^2}=\dfrac15$.`,
      ],
      r`(a) $P=\frac34m_pc$. (b) $r=\frac15$.`,
    ),
    q(
      "Questão 9",
      r`Considere uma partícula de massa $m$ confinada em uma caixa infinita de lado $L$. Dentro da caixa, $0<x<L$, a energia potencial é nula. Fora dos limites da caixa a energia potencial é infinita. (a) Quais são os valores da função de onda independente no tempo, $u(x)$, em $x=0$ e em $x=L$? (b) Encontre a função de onda independente do tempo, $u_n(x)$, normalizada para o estado de energia de ordem n da caixa, $n=\{1,2,3,\dots\}$. (c) Quais os valores permitidos para o comprimento de onda, $\lambda_n$, da partícula na caixa? (d) Considere que a partícula na caixa se encontra no primeiro estado excitado de energia. Qual é a probabilidade, $P$, dela ser encontrada na região $0<x<L/2$?`,
      [
        r`**(a)** Fora da caixa a função é nula e ela precisa ser contínua: $u(0)=u(L)=0$.`,
        r`**(b)** Dentro, $u''=-k^2u$ com $u(0)=0$: $u=A\sen kx$. $u(L)=0\Rightarrow k=\frac{n\pi}L$. Normalizando, $A^2\frac L2=1$: $u_n(x)=\sqrt{\dfrac2L}\sen\dfrac{n\pi x}{L}$.`,
        r`**(c)** $\lambda_n=\dfrac{2\pi}{k_n}=\dfrac{2L}n$.`,
        r`**(d)** Primeiro excitado: $n=2$. $|u_2|^2=\frac2L\sen^2\frac{2\pi x}L$ é simétrica em torno de $\frac L2$, então metade da probabilidade fica em cada metade: $P=\frac12$.`,
      ],
      r`(a) $u(0)=u(L)=0$. (b) $u_n=\sqrt{\frac2L}\sen\frac{n\pi x}L$. (c) $\lambda_n=\frac{2L}n$. (d) $P=\frac12$.`,
    ),
  ],
};
