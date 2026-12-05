import { exm, r } from "../algebra-linear/helpers";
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
      id: "carga",
      title: "O que é carga elétrica",
      blocks: [
        {
          type: "text",
          text: r`Toda matéria é feita de prótons (carga $+$), elétrons (carga $-$) e nêutrons (sem carga). Um corpo "neutro" não é um corpo sem cargas: é um corpo com **o mesmo número** de prótons e elétrons. Eletrizar um corpo é quase sempre mexer nos **elétrons**, que são leves e ficam na parte de fora dos átomos; os prótons estão presos no núcleo.`,
        },
        {
          type: "list",
          items: [
            r`Cargas de mesmo sinal se repelem; de sinais opostos se atraem.`,
            r`**Quantização:** $q=ne$, com $e=1{,}6\times10^{-19}$ C. **Conservação:** a carga total de um sistema isolado não muda.`,
            r`**Condutores** têm cargas livres (metais); **isolantes**, não. Eletrização por atrito, contato e indução.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** um corpo positivo **perdeu elétrons**, ele não "ganhou prótons". E $1$ C é uma carga enorme ($6{,}25\times10^{18}$ elétrons): em eletrostática as cargas costumam vir em $\mu$C ($10^{-6}$) ou nC ($10^{-9}$). Sempre converta antes de jogar na fórmula.`,
        },
      ],
    },
    {
      id: "eletrizacao",
      title: "Como se eletriza um corpo",
      blocks: [
        {
          type: "list",
          items: [
            r`**Atrito:** dois materiais diferentes trocam elétrons. Os dois ficam com cargas **opostas** e de mesmo módulo.`,
            r`**Contato:** dois condutores se tocam e a carga se redistribui. Se forem **iguais**, cada um fica com a média: $\frac{q_1+q_2}{2}$ (com sinal!).`,
            r`**Indução:** aproxima-se um corpo carregado **sem tocar**; as cargas do condutor se separam. Ligando à terra e depois desligando (com o indutor ainda perto), o condutor fica com carga **oposta** à do indutor.`,
          ],
        },
        {
          type: "text",
          text: r`**Polarização:** um isolante não tem cargas livres, mas suas moléculas se "esticam": o lado mais perto do corpo carregado fica com carga oposta. Como esse lado está mais perto, a atração vence a repulsão. É por isso que um corpo carregado atrai até objetos **neutros**.`,
        },
      ],
    },
    {
      id: "coulomb",
      title: "Lei de Coulomb",
      blocks: [
        {
          type: "formula",
          title: "Lei de Coulomb",
          text: r`$$F=k\frac{|q_1q_2|}{r^2},\qquad k=\frac{1}{4\pi\varepsilon_0}=8{,}99\times10^9\ \text{N·m}^2\text{/C}^2$$ Com várias cargas, a força resultante é a **soma vetorial** (superposição).`,
        },
        {
          type: "text",
          text: r`A fórmula dá só o **módulo**. A direção é a da reta que une as cargas, e o sentido você decide pelos sinais (repulsão ou atração). Repare que é igualzinha à gravitação de Newton, trocando massas por cargas, mas muito mais forte e podendo ser repulsiva.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** com três ou mais cargas, **não some os módulos**. Calcule cada força separada, desenhe as setas, decomponha em $x$ e $y$ e só então some. E $r$ é a distância **entre os centros**, ao quadrado: dobrar a distância divide a força por $4$.`,
        },
        {
          type: "example",
          statement: r`Duas cargas de $2\,\mu$C a $3$ cm. Força entre elas?`,
          steps: [r`$F=9\times10^9\frac{(2\times10^{-6})^2}{(0{,}03)^2}=9\times10^9\cdot\frac{4\times10^{-12}}{9\times10^{-4}}$.`],
          answer: r`$40$ N (repulsiva)`,
        },
        {
          type: "text",
          text: r`**Roteiro para equilíbrio de uma carga entre outras duas:** se as fixas têm **mesmo sinal**, o ponto de equilíbrio fica **entre** elas, mais perto da menor. Se têm sinais **opostos**, fica **fora**, do lado da de menor módulo. Escreva $F_1=F_2$, cancele o que der e tire a raiz.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Quantos elétrons formam $-1$ C?`, r`$n=q/e$.`, [r`Cada elétron carrega $1{,}6\times10^{-19}$ C. Quantos "pacotes" cabem em $1$ C?`, r`$n=\frac{1}{1{,}6\times10^{-19}}$.`], r`$6{,}25\times10^{18}$`, {
        takeaway: r`$1$ C são $6{,}25\times10^{18}$ elétrons: uma carga gigantesca.`,
      }),
      exm(r`Duas cargas de $1\,\mu$C a $1$ m. Força?`, r`$kq^2/r^2$.`, [r`$q=10^{-6}$ C, então $q^2=10^{-12}$; $r^2=1$.`, r`$F=9\times10^9\cdot10^{-12}$.`], r`$9\times10^{-3}$ N`, {
        takeaway: r`Converta $\mu$C para C antes de tudo.`,
      }),
      exm(r`Distância dobra: força?`, r`$1/r^2$.`, [r`$F\propto\frac{1}{r^2}$: com $2r$, o denominador fica $4r^2$.`, r`$F'=\frac{F}{4}$.`], r`Cai para $1/4$`, {
        pitfalls: [r`Dizer que cai à metade: a dependência é com o **quadrado** da distância.`],
        takeaway: r`Distância $\times n$ ⟹ força $\div n^2$.`,
      }),
      exm(r`Duas esferas iguais com $+6$ e $-2\,\mu$C se tocam. Carga de cada uma depois?`, r`Média.`, [r`Carga total (conservada): $6+(-2)=+4\,\mu$C.`, r`Esferas iguais dividem igualmente: $\frac{6-2}{2}$.`], r`$+2\,\mu$C cada`, {
        pitfalls: [r`Somar os módulos ($6+2$) esquecendo o sinal da negativa.`],
        takeaway: r`Contato entre esferas iguais: cada uma fica com a média **com sinal**.`,
      }),
      exm(r`Um corpo pode ter carga de $2{,}4\times10^{-19}$ C?`, r`Múltiplo de $e$?`, [r`Toda carga é um número **inteiro** de cargas elementares.`, r`$\frac{2{,}4}{1{,}6}=1{,}5$.`, r`Meio elétron não existe.`], r`Não: não é múltiplo de $e$`, {
        takeaway: r`Teste de quantização: $q/e$ tem que dar inteiro.`,
      }),
    ],
    [
      exm(r`Elétron e próton no hidrogênio ($r=5{,}3\times10^{-11}$ m). Força elétrica?`, r`$ke^2/r^2$.`, [r`As duas cargas têm módulo $e$: $q_1q_2=e^2=2{,}56\times10^{-38}$.`, r`$r^2=(5{,}3\times10^{-11})^2=2{,}81\times10^{-21}$.`, r`$\frac{9\times10^9\cdot2{,}56\times10^{-38}}{2{,}81\times10^{-21}}$.`], r`$\approx8{,}2\times10^{-8}$ N`, {
        takeaway: r`Parece pouco, mas para um elétron é uma força enorme: é ela que segura o átomo.`,
      }),
      exm(r`Cargas $+q$ em $x=0$ e $+4q$ em $x=3$ m. Onde uma terceira carga fica em equilíbrio?`, r`Entre elas: $\frac{q}{x^2}=\frac{4q}{(3-x)^2}$.`, [r`Mesmo sinal: o ponto fica **entre** elas (fora, as duas empurram para o mesmo lado).`, r`Igualando as forças: $\frac{q}{x^2}=\frac{4q}{(3-x)^2}$. Tirando a raiz: $\frac{1}{x}=\frac{2}{3-x}$.`, r`$3-x=2x$.`], r`$x=1$ m`, {
        understand: r`Não importa o sinal nem o valor da terceira carga: ela aparece dos dois lados e cancela.`,
        takeaway: r`O equilíbrio fica mais perto da carga **menor**.`,
      }),
      exm(r`Três cargas de $1\,\mu$C nos vértices de um triângulo equilátero de $1$ m. Força numa delas?`, r`Duas forças de $9$ mN a $60°$.`, [r`Cada vizinha empurra com $F=\frac{9\times10^9\cdot10^{-12}}{1}=9$ mN, ao longo do lado.`, r`As duas forças fazem $60°$ entre si; por simetria, a resultante fica na bissetriz, e cada uma contribui com $F\cos30°$.`, r`$2\cdot9\times10^{-3}\cos30°$.`], r`$\approx15{,}6$ mN`, {
        pitfalls: [r`Somar $9+9=18$ mN: as forças não são paralelas.`],
        takeaway: r`Forças iguais com ângulo $\alpha$ entre si: resultante $2F\cos(\alpha/2)$.`,
      }),
      exm(r`Duas esferas iguais se repelem com $0{,}9$ N a $10$ cm com cargas iguais. Carga de cada?`, r`$q=r\sqrt{F/k}$.`, [r`$F=\frac{kq^2}{r^2}\Rightarrow q=r\sqrt{\frac{F}{k}}$.`, r`$\frac{F}{k}=\frac{0{,}9}{9\times10^9}=10^{-10}$.`, r`$0{,}1\sqrt{10^{-10}}$.`], r`$1\,\mu$C`, {
        takeaway: r`Isolar $q$ em Coulomb: $q=r\sqrt{F/k}$.`,
      }),
      exm(r`Como eletrizar uma esfera metálica por indução com carga positiva usando um bastão negativo?`, r`Aproxime, aterre, desligue o terra, afaste.`, [r`Com o bastão perto, os elétrons livres da esfera são repelidos para o lado oposto.`, r`O bastão repele elétrons para o terra; corta-se o terra com o bastão perto; a esfera fica com falta de elétrons.`], r`Aproximar, aterrar, desligar o terra e só então afastar o bastão`, {
        pitfalls: [r`Afastar o bastão antes de desligar o terra: os elétrons voltam e a esfera fica neutra.`],
        takeaway: r`Na indução, o corpo fica com carga **oposta** à do indutor.`,
      }),
    ],
    [
      exm(r`Razão entre força elétrica e gravitacional entre dois prótons.`, r`$\frac{ke^2}{Gm^2}$.`, [r`As duas forças caem com $1/r^2$, então a razão não depende da distância.`, r`$\frac{9\times10^9\cdot2{,}56\times10^{-38}}{6{,}67\times10^{-11}\cdot(1{,}67\times10^{-27})^2}$.`], r`$\approx1{,}2\times10^{36}$`, {
        takeaway: r`Entre partículas, a gravidade é desprezível; ela só domina em escala de planeta porque a matéria é neutra.`,
      }),
      exm(r`Duas bolinhas de $1$ g penduradas por fios de $50$ cm no mesmo ponto, com mesma carga, ficam a $10$ cm. Carga ($g=10$)?`, r`$\tan\theta=\frac{F}{mg}$, $\tan\theta\approx\frac{0{,}05}{0{,}5}$.`, [r`Em cada bolinha: peso para baixo, tração no fio e força elétrica horizontal. Equilíbrio: $\tan\theta=\frac{F}{mg}$.`, r`Cada bolinha está a $5$ cm do centro com fio de $50$ cm: ângulo pequeno, $\tan\theta\approx0{,}1$.`, r`$F=10^{-3}\cdot10\cdot0{,}1=10^{-3}$ N.`, r`$q=0{,}1\sqrt{\frac{10^{-3}}{9\times10^9}}$.`], r`$\approx33$ nC`, {
        pitfalls: [r`Usar $10$ cm como distância de cada bolinha ao eixo: são $5$ cm (metade da separação).`],
        takeaway: r`Pêndulo carregado: $\tan\theta=F_{\text{el}}/mg$.`,
      }),
      exm(r`Cargas $q$ nos quatro cantos de um quadrado de lado $a$. Força numa delas?`, r`Duas a $a$ e uma a $a\sqrt2$.`, [r`As duas vizinhas empurram com $\frac{kq^2}{a^2}$ cada, perpendiculares entre si: resultante $\sqrt2\frac{kq^2}{a^2}$ ao longo da diagonal.`, r`A oposta, a $a\sqrt2$, empurra com $\frac{kq^2}{2a^2}$, também ao longo da diagonal.`, r`$\frac{kq^2}{a^2}\left(\sqrt2+\frac12\right)$.`], r`$\frac{kq^2}{a^2}(\sqrt2+\tfrac12)\approx1{,}91\frac{kq^2}{a^2}$, para fora`, {
        takeaway: r`Use a simetria para descobrir a direção antes de calcular.`,
      }),
      exm(r`$+q$ em $x=0$ e $-q$ em $x=d$. Onde uma carga de prova sente força nula?`, r`Entre elas, as forças se somam.`, [r`Entre as cargas, uma empurra e a outra puxa para o **mesmo** lado: nunca anula.`, r`Fora delas, a mais perto domina sempre, e com cargas iguais em módulo nunca se anulam.`], r`Em nenhum ponto (exceto no infinito)`, {
        takeaway: r`Sinais opostos: equilíbrio só fora, do lado da menor. Se forem iguais em módulo, não existe.`,
      }),
      exm(r`Uma moeda de cobre tem $\sim2\times10^{23}$ átomos com $29$ elétrons cada. Que fração dos elétrons tirar para dar $1\,\mu$C?`, r`$n=6{,}25\times10^{12}$.`, [r`Elétrons a tirar: $n=\frac{10^{-6}}{1{,}6\times10^{-19}}=6{,}25\times10^{12}$.`, r`Elétrons na moeda: $2\times10^{23}\cdot29=5{,}8\times10^{24}$.`, r`$\frac{6{,}25\times10^{12}}{5{,}8\times10^{24}}$.`], r`$\approx10^{-12}$`, {
        takeaway: r`Eletrizar mexe numa fração ínfima dos elétrons.`,
      }),
    ],
    [
      exm(r`Carga $Q$ dividida em $q$ e $Q-q$. Que $q$ maximiza a repulsão a uma distância fixa?`, r`Maximize $q(Q-q)$.`, [r`$F\propto q(Q-q)=Qq-q^2$.`, r`Derivada: $Q-2q=0$.`], r`$q=Q/2$`, {
        takeaway: r`Produto com soma fixa é máximo quando as partes são iguais.`,
      }),
      exm(r`Carga $q$ de massa $m$ oscila no eixo de um anel de carga $Q$ (sinal oposto) e raio $R$. Período para pequenas oscilações?`, r`$F\approx-\frac{kQq}{R^3}z$.`, [r`Campo do anel no eixo: $E=\frac{kQz}{(z^2+R^2)^{3/2}}$. Para $z\ll R$: $E\approx\frac{kQz}{R^3}$.`, r`Como os sinais são opostos, a força puxa de volta ao centro: $F\approx-\frac{kQq}{R^3}z$, uma "mola".`, r`$\omega^2=\frac{kQq}{mR^3}$.`], r`$T=2\pi\sqrt{\frac{mR^3}{kQq}}$`, {
        takeaway: r`Força $\propto-z$ ⟹ MHS com $\omega^2=k_{\text{ef}}/m$.`,
      }),
      exm(r`Por que um pente eletrizado atrai papel neutro?`, r`Polarização.`, [r`O pente polariza o papel: cargas opostas ficam mais perto e a atração vence a repulsão.`, r`Como a força cai com a distância, o lado mais próximo ganha.`], r`Por indução (polarização); a carga oposta fica mais próxima`, {
        takeaway: r`Corpo carregado atrai neutro, sempre (nunca repele).`,
      }),
      exm(r`Duas cargas positivas $q$ em $(\pm a,0)$. Força numa carga $Q$ em $(0,y)$; onde é máxima?`, r`$F_y=\frac{2kqQy}{(a^2+y^2)^{3/2}}$.`, [r`As componentes $x$ se cancelam; cada carga contribui com $\frac{kqQ}{a^2+y^2}\cdot\frac{y}{\sqrt{a^2+y^2}}$ em $y$.`, r`Derive: $a^2+y^2-3y^2=0$.`], r`Em $y=a/\sqrt2$`, {
        understand: r`Em $y=0$ a força é nula (simetria); longe, ela cai. Então tem um máximo no meio.`,
        takeaway: r`Mesmo resultado do campo máximo no eixo de um anel.`,
      }),
      exm(r`Teorema de Earnshaw: uma carga pode ficar em equilíbrio estável só com forças eletrostáticas?`, r`Lei de Gauss em torno do ponto.`, [r`Equilíbrio estável exigiria campo apontando para dentro em todas as direções, o que daria fluxo líquido sem carga dentro.`, r`Isso contradiz a lei de Gauss.`], r`Não`, {
        takeaway: r`Só com eletrostática, equilíbrios são sempre instáveis em alguma direção.`,
      }),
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
      title: "Por que inventar o campo",
      blocks: [
        {
          type: "text",
          text: r`Coulomb diz quanto uma carga empurra outra, mas é chato recalcular tudo para cada carga de prova. A ideia do **campo** é separar as coisas: as cargas-fonte "deformam" o espaço ao redor, e qualquer carga que aparecer ali sente uma força $\vec F=q\vec E$. O campo é a força **por unidade de carga**, e existe mesmo sem ninguém para sentir.`,
        },
        {
          type: "formula",
          title: "Definição e carga pontual",
          text: r`$$\vec E=\frac{\vec F}{q_0},\qquad E=k\frac{|q|}{r^2}$$ Aponta para fora da carga positiva e para dentro da negativa.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** o campo aponta no sentido da força sobre uma carga **positiva**. Num elétron, a força é **oposta** ao campo. E o campo num ponto **não depende** da carga que você coloca lá: dobrar $q_0$ dobra a força, mas $E$ fica igual.`,
        },
      ],
    },
    {
      id: "superposicao",
      title: "Várias cargas e linhas de campo",
      blocks: [
        {
          type: "text",
          text: r`Com várias cargas, **some os vetores**. O roteiro: (1) calcule o módulo de cada campo com $k|q|/r^2$; (2) desenhe a seta de cada um (sai da positiva, entra na negativa); (3) use simetria para ver quais componentes se cancelam; (4) some o que sobra.`,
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
        {
          type: "warning",
          text: r`Onde o campo é **nulo**? Mesmos sinais: entre as cargas, mais perto da menor. Sinais opostos: fora delas, do lado da de **menor módulo**. É a mesma lógica do equilíbrio em Coulomb.`,
        },
      ],
    },
    {
      id: "movimento",
      title: "Carga se movendo num campo uniforme",
      blocks: [
        {
          type: "text",
          text: r`Entre placas paralelas o campo é uniforme, então a aceleração $a=\frac{qE}{m}$ é constante: é **lançamento de projétil**, com $qE/m$ no lugar de $g$. Na direção do campo, MUV; na direção perpendicular, velocidade constante. Para elétrons e prótons, o peso é desprezível perto da força elétrica.`,
        },
        {
          type: "text",
          text: r`Atalho de energia: a carga solta do repouso que anda $d$ ao longo do campo ganha $\frac12mv^2=qEd$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Campo de $1\,\mu$C a $3$ m.`, r`$kq/r^2$.`, [r`$kq=9\times10^9\cdot10^{-6}=9\times10^3$; $r^2=9$.`, r`$\frac{9\times10^3}{9}$.`], r`$1000$ N/C`, {
        takeaway: r`$E=kq/r^2$, sempre com $q$ em coulombs.`,
      }),
      exm(r`Força num elétron num campo de $1000$ N/C.`, r`$eE$.`, [r`$F=eE=1{,}6\times10^{-19}\cdot1000$.`, r`$1{,}6\times10^{-16}$.`, r`Carga negativa: força contra o campo.`], r`$1{,}6\times10^{-16}$ N, oposta ao campo`, {
        takeaway: r`Elétron vai **contra** as linhas de campo.`,
      }),
      exm(r`As linhas de campo podem se cruzar?`, r`Campo tem uma só direção em cada ponto.`, [r`Se duas linhas se cruzassem, o campo naquele ponto teria duas direções ao mesmo tempo.`, r`Não.`], r`Não`, {
        takeaway: r`Em cada ponto, um único vetor campo.`,
      }),
      exm(r`Campo aponta para fora de cargas de qual sinal?`, r`Força numa carga de prova positiva.`, [r`Uma carga de prova positiva é repelida por cargas positivas.`, r`Positivas.`], r`Positivas`, {
        takeaway: r`Sai da $+$, entra na $-$.`,
      }),
      exm(r`Força de $0{,}02$ N numa carga de $4\,\mu$C. Campo?`, r`$F/q$.`, [r`$E=\frac{0{,}02}{4\times10^{-6}}$.`, r`$5000$.`], r`$5000$ N/C`, {
        takeaway: r`$E=F/q$: unidade N/C.`,
      }),
    ],
    [
      exm(r`Aceleração de um elétron em $E=10^4$ N/C.`, r`$eE/m$.`, [r`Força: $eE=1{,}6\times10^{-19}\cdot10^4=1{,}6\times10^{-15}$ N.`, r`$\frac{1{,}6\times10^{-15}}{9{,}11\times10^{-31}}$.`], r`$\approx1{,}76\times10^{15}$ m/s²`, {
        takeaway: r`Elétrons são tão leves que acelerações de $10^{15}$ m/s² são comuns: o peso some perto disso.`,
      }),
      exm(r`Duas cargas $+q$ iguais em $x=\pm a$. Campo na origem?`, r`Simetria.`, [r`A da esquerda empurra para $+x$; a da direita, para $-x$, com o mesmo módulo.`, r`Iguais e opostos.`], r`Zero`, {
        takeaway: r`Ponto de simetria entre cargas iguais: campo nulo.`,
      }),
      exm(r`Campo no ponto $(0,a)$ para as mesmas cargas.`, r`Componentes $x$ se cancelam.`, [r`Distância de cada carga ao ponto: $a\sqrt2$, então cada campo vale $\frac{kq}{2a^2}$.`, r`Cada um faz $45°$ com o eixo $y$; sobram as componentes $y$: $2\frac{kq}{2a^2}\cdot\frac{1}{\sqrt2}$.`], r`$\frac{kq}{\sqrt2a^2}$ para $+y$`, {
        pitfalls: [r`Usar $a$ como distância em vez de $a\sqrt2$.`],
        takeaway: r`Simetria: some só a componente que não cancela.`,
      }),
      exm(r`Gota de óleo de $10^{-14}$ kg em equilíbrio num campo vertical de $6{,}1\times10^4$ N/C ($g=9{,}8$). Quantos elétrons em excesso?`, r`$qE=mg$.`, [r`Equilíbrio: força elétrica para cima igual ao peso.`, r`$q=\frac{mg}{E}=\frac{9{,}8\times10^{-14}}{6{,}1\times10^4}=1{,}6\times10^{-18}$ C.`, r`$n=q/e=10$.`], r`$10$ elétrons`, {
        takeaway: r`É o experimento de Millikan: foi assim que se mediu $e$.`,
      }),
      exm(r`Dipolo de $p=2\times10^{-9}$ C·m a $90°$ de $E=10^5$ N/C. Torque?`, r`$pE\sin\theta$.`, [r`$\tau=pE\sin90°=2\times10^{-9}\cdot10^5$.`, r`$2\times10^{-4}$.`], r`$2\times10^{-4}$ N·m`, {
        takeaway: r`Torque máximo a $90°$; nulo quando alinhado.`,
      }),
    ],
    [
      exm(r`Elétron entra a $2\times10^6$ m/s perpendicular a um campo de $10^4$ N/C entre placas de $5$ cm. Desvio ao sair?`, r`$t=L/v$; $y=\frac12at^2$.`, [r`Na horizontal, velocidade constante: $t=\frac{0{,}05}{2\times10^6}=2{,}5\times10^{-8}$ s. Na vertical, $a=1{,}76\times10^{15}$.`, r`$y=0{,}5\cdot1{,}76\times10^{15}\cdot6{,}25\times10^{-16}$.`, r`Dá mais de meio metro: muito maior que a distância entre placas reais.`], r`$\approx0{,}55$ m (bate na placa antes de sair)`, {
        understand: r`É um projétil "deitado": o campo faz o papel da gravidade.`,
        takeaway: r`Separe: velocidade constante na direção perpendicular ao campo, MUV ao longo dele.`,
      }),
      exm(r`Campo de um dipolo no eixo, longe ($x\gg d$).`, r`Diferença de dois campos.`, [r`No eixo, a positiva e a negativa dão campos opostos, de módulos quase iguais.`, r`$kq\left[\frac1{(x-d/2)^2}-\frac1{(x+d/2)^2}\right]\approx\frac{2kqd}{x^3}$.`], r`$E\approx\frac{2kp}{x^3}$`, {
        takeaway: r`Dipolo cai com $1/r^3$: mais rápido que uma carga, porque as duas quase se cancelam de longe.`,
      }),
      exm(r`Energia para girar um dipolo de alinhado para oposto ao campo.`, r`$\Delta U=-pE\cos180°+pE\cos0°$.`, [r`$U=-pE\cos\theta$: alinhado vale $-pE$; oposto vale $+pE$.`, r`$pE+pE$.`], r`$2pE$`, {
        takeaway: r`Alinhado é o mínimo de energia; oposto, o máximo.`,
      }),
      exm(r`Cargas $+q$ em $(0,0)$ e $-2q$ em $(d,0)$. Onde o campo se anula no eixo $x$?`, r`À esquerda da menor carga: $\frac{q}{x^2}=\frac{2q}{(x+d)^2}$.`, [r`Sinais opostos: entre elas os campos se somam. O ponto fica fora, do lado da menor ($+q$), à esquerda.`, r`Chamando de $x$ a distância até $+q$: $\frac{q}{x^2}=\frac{2q}{(x+d)^2}$.`, r`$x+d=\sqrt2x$: $x=\frac{d}{\sqrt2-1}=2{,}41d$.`], r`Em $x\approx-2{,}41d$`, {
        pitfalls: [r`Procurar o ponto entre as cargas: com sinais opostos, ali os campos apontam para o mesmo lado.`],
        takeaway: r`Campo nulo com sinais opostos: fora, do lado da carga menor.`,
      }),
      exm(r`Próton solto do repouso num campo de $500$ N/C. Velocidade após $2$ cm?`, r`$qEd=\frac12mv^2$.`, [r`O trabalho da força elétrica vira energia cinética.`, r`$v^2=\frac{2\cdot1{,}6\times10^{-19}\cdot500\cdot0{,}02}{1{,}67\times10^{-27}}=1{,}92\times10^9$.`], r`$\approx4{,}4\times10^4$ m/s`, {
        takeaway: r`Energia é mais rápido que cinemática quando não pedem o tempo.`,
      }),
    ],
    [
      exm(r`Dipolo num campo uniforme oscila em torno do alinhamento. Período para pequenas oscilações (momento de inércia $I$)?`, r`$\tau=-pE\theta$.`, [r`Torque restaurador: $\tau=-pE\sin\theta\approx-pE\theta$.`, r`$I\ddot\theta=-pE\theta$.`], r`$T=2\pi\sqrt{I/(pE)}$`, {
        takeaway: r`Igual a um pêndulo de torção, com $pE$ no lugar de $\kappa$.`,
      }),
      exm(r`Força sobre um dipolo num campo não uniforme $E(x)$, alinhado com $x$.`, r`$F=p\frac{dE}{dx}$.`, [r`As duas cargas sentem campos ligeiramente diferentes.`, r`$F=qE(x+d)-qE(x)\approx qd\frac{dE}{dx}$.`], r`$F=p\,dE/dx$ (puxado para onde o campo é mais forte)`, {
        takeaway: r`Campo uniforme só gira o dipolo; não uniforme, também o puxa.`,
      }),
      exm(r`Carga de prova no centro de um hexágono com $+q$ em cinco vértices e nada no sexto. Campo no centro (lado $a$)?`, r`Complete com o sexto e subtraia.`, [r`Num hexágono regular, a distância do centro ao vértice é $a$.`, r`Seis cargas: zero. Sem a sexta: o campo dela com sinal trocado.`, r`O campo da sexta apontaria para longe dela; sem ela, sobra o oposto.`], r`$kq/a^2$, apontando para o vértice vazio`, {
        takeaway: r`Truque: complete a figura simétrica e subtraia o que falta.`,
      }),
      exm(r`Elétron lançado a $45°$ contra um campo uniforme vertical (como um projétil). Alcance máximo para $v_0$ e $E$?`, r`Aceleração $eE/m$.`, [r`É exatamente um projétil com "gravidade" $a=\frac{eE}{m}$.`, r`$R=\frac{v_0^2}{a}$ com $a=\frac{eE}m$.`], r`$R=mv_0^2/(eE)$`, {
        takeaway: r`Troque $g$ por $qE/m$ e use as fórmulas de projétil.`,
      }),
      exm(r`Quadrupolo: $+q$ em $\pm d$ e $-2q$ na origem. Como cai o campo no eixo longe?`, r`Monopolo e dipolo se anulam.`, [r`Carga total zero (sem termo $1/x^2$) e é simétrico (sem termo de dipolo $1/x^3$).`, r`Expandindo, o primeiro termo não nulo é $\propto\frac{1}{x^4}$.`], r`$E\propto1/x^4$`, {
        takeaway: r`Carga: $1/r^2$; dipolo: $1/r^3$; quadrupolo: $1/r^4$.`,
      }),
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
      id: "ideia",
      title: "A ideia: picotar e somar",
      blocks: [
        {
          type: "text",
          text: r`Um fio ou um disco carregado tem carga espalhada, não pontual. A estratégia é sempre a mesma: **picote** o objeto em pedacinhos $dq$ tão pequenos que cada um é uma carga pontual, escreva o campo $d\vec E$ de um pedacinho e **some todos** com uma integral.`,
        },
        {
          type: "formula",
          title: "Distribuição contínua",
          text: r`$$d\vec E=k\frac{dq}{r^2}\hat r,\qquad dq=\lambda\,dl=\sigma\,dA=\rho\,dV$$ Antes de integrar, use simetria para descobrir quais componentes se cancelam.`,
        },
        {
          type: "list",
          items: [
            r`$\lambda$ (C/m): carga por comprimento, para fios e barras: $dq=\lambda\,dx$.`,
            r`$\sigma$ (C/m²): carga por área, para placas e discos: $dq=\sigma\,dA$. Num disco, anel fino de raio $r$: $dA=2\pi r\,dr$.`,
            r`$\rho$ (C/m³): carga por volume. Numa esfera, casca fina: $dV=4\pi r^2dr$.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** **não dá para integrar vetor direto.** Integre componente por componente. E quase sempre a simetria mata uma delas antes de você começar: no eixo de um anel, as componentes laterais de pedacinhos opostos se cancelam e só sobra a componente ao longo do eixo.`,
        },
      ],
    },
    {
      id: "resultados",
      title: "Os resultados que você precisa saber",
      blocks: [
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
          type: "text",
          text: r`**Confira sempre os limites:** longe de qualquer objeto finito ($z\gg R$), o campo tem que virar o de uma carga pontual $kQ/z^2$. Muito perto de um disco ($z\ll R$), ele "parece" um plano infinito. Se sua resposta não passa nesses testes, tem erro.`,
        },
        {
          type: "example",
          statement: r`Barra de comprimento $L$ e carga $Q$ uniforme no eixo $x$ de $0$ a $L$. Campo no ponto $x=L+a$?`,
          steps: [r`$dE=\frac{k\lambda\,dx}{(L+a-x)^2}$.`, r`$E=k\lambda\left[\frac{1}{a}-\frac{1}{L+a}\right]=\frac{kQ}{a(L+a)}$.`],
          answer: r`$E=\frac{kQ}{a(L+a)}$ ao longo de $+x$`,
        },
        {
          type: "text",
          text: r`Teste do exemplo: com $a\gg L$, $E\approx\frac{kQ}{a^2}$, uma carga pontual. Passou.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Fio de $2$ m com $4\,\mu$C uniformes. Densidade linear?`, r`$Q/L$.`, [r`$\lambda=\frac{4\,\mu\text{C}}{2\text{ m}}$.`, r`$2\,\mu$C/m.`], r`$2\,\mu$C/m`, {
        takeaway: r`$\lambda=Q/L$.`,
      }),
      exm(r`Campo de um fio infinito com $\lambda=1\,\mu$C/m a $1$ m.`, r`$2k\lambda/r$.`, [r`$E=\frac{2k\lambda}{r}=\frac{2\cdot9\times10^9\cdot10^{-6}}{1}$.`, r`$2\cdot9\times10^3$.`], r`$1{,}8\times10^4$ N/C`, {
        takeaway: r`Fio infinito: $E\propto1/r$ (não $1/r^2$).`,
      }),
      exm(r`Campo no centro de um anel uniformemente carregado.`, r`Simetria.`, [r`Cada pedacinho tem um "parceiro" do lado oposto, à mesma distância.`, r`Contribuições opostas se cancelam.`], r`Zero`, {
        takeaway: r`No centro de um anel, campo nulo (mas o potencial não!).`,
      }),
      exm(r`Plano infinito com $\sigma=8{,}85\times10^{-12}$ C/m². Campo?`, r`$\sigma/2\varepsilon_0$.`, [r`$\frac{\sigma}{\varepsilon_0}=1$; com o fator $2$: $\frac12$.`], r`$0{,}5$ N/C`, {
        takeaway: r`Plano infinito: $\sigma/(2\varepsilon_0)$, sem depender da distância.`,
      }),
      exm(r`Longe de um anel ($z\gg R$), o campo se parece com o de quê?`, r`$z^2+R^2\approx z^2$.`, [r`$\frac{kQz}{(z^2)^{3/2}}=$`, r`$\frac{kQ}{z^2}$.`], r`Uma carga pontual`, {
        takeaway: r`De longe, todo objeto carregado vira carga pontual.`,
      }),
    ],
    [
      exm(r`Anel de $R=0{,}1$ m e $Q=10$ nC. Campo no eixo a $z=0{,}1$ m.`, r`$\frac{kQz}{(z^2+R^2)^{3/2}}$.`, [r`$kQ=9\times10^9\cdot10^{-8}=90$; $z^2+R^2=0{,}02$.`, r`$\frac{90\cdot0{,}1}{(0{,}02)^{3/2}}=\frac{9}{2{,}83\times10^{-3}}$.`], r`$\approx3{,}2\times10^3$ N/C`, {
        takeaway: r`Calcule $z^2+R^2$ primeiro e depois eleve a $3/2$.`,
      }),
      exm(r`Em que $z$ o campo do anel é máximo?`, r`Derive.`, [r`$\frac{d}{dz}\frac{z}{(z^2+R^2)^{3/2}}=\frac{(z^2+R^2)-3z^2}{(z^2+R^2)^{5/2}}$.`, r`$R^2-2z^2=0$.`], r`$z=R/\sqrt2$`, {
        understand: r`No centro o campo é zero; longe, cai. Tem que existir um máximo no meio.`,
        takeaway: r`Campo do anel: máximo em $z=R/\sqrt2$.`,
      }),
      exm(r`Dois planos paralelos com $+\sigma$ e $-\sigma$. Campo entre eles e fora?`, r`Some os de cada plano.`, [r`Cada plano dá $\frac{\sigma}{2\varepsilon_0}$: o positivo aponta para longe dele, o negativo, para perto.`, r`Entre: $\frac\sigma{\varepsilon_0}$; fora: zero.`], r`$\sigma/\varepsilon_0$ entre e zero fora`, {
        takeaway: r`É o capacitor de placas: campo uniforme dentro, nulo fora.`,
      }),
      exm(r`Disco de raio $R$ muito perto ($z\ll R$): campo?`, r`$\frac{z}{\sqrt{z^2+R^2}}\to0$.`, [r`O termo $\frac{z}{\sqrt{z^2+R^2}}$ vai a zero.`, r`$\frac{\sigma}{2\varepsilon_0}$.`], r`$\sigma/(2\varepsilon_0)$, como o plano infinito`, {
        takeaway: r`De muito perto, o disco "parece" infinito.`,
      }),
      exm(r`Escreva $dq$ para uma esfera com $\rho(r)=\rho_0\frac rR$ em cascas.`, r`Casca de raio $r$ e espessura $dr$.`, [r`Volume da casca: área $4\pi r^2$ vezes espessura $dr$.`, r`$dq=\rho_0\frac rR4\pi r^2dr$.`], r`$dq=\frac{4\pi\rho_0}{R}r^3dr$`, {
        takeaway: r`Densidade variável: escolha pedacinhos onde ela é constante (cascas).`,
      }),
    ],
    [
      exm(r`Fio finito de $-a$ a $a$ no eixo $x$; campo no ponto $(0,y)$.`, r`Componente $y$: $\int\frac{k\lambda y\,dx}{(x^2+y^2)^{3/2}}$.`, [r`Por simetria, as componentes $x$ de $x$ e $-x$ se cancelam.`, r`Integrando de $-a$ a $a$ (substituição $x=y\tan\theta$): $\frac{k\lambda}{y}\frac{2a}{\sqrt{a^2+y^2}}$.`], r`$E=\frac{2k\lambda a}{y\sqrt{a^2+y^2}}$`, {
        takeaway: r`Integrais com $(x^2+y^2)^{3/2}$: substitua $x=y\tan\theta$.`,
      }),
      exm(r`Mostre que o fio finito tende ao infinito quando $a\to\infty$.`, r`Limite.`, [r`$\frac{2a}{\sqrt{a^2+y^2}}\to2$.`, r`Fica $\frac{2k\lambda}{y}$.`], r`$E\to2k\lambda/y$`, {
        takeaway: r`Teste de limite: resultado geral tem que reproduzir o caso conhecido.`,
      }),
      exm(r`Semianel de raio $R$ com carga $Q$. Campo no centro.`, r`Só a componente de simetria sobra.`, [r`Todo pedacinho está à distância $R$ do centro; $dq=\lambda R\,d\theta$.`, r`$\lambda=\frac{Q}{\pi R}$; $E=\int_0^\pi\frac{k\lambda R\,d\theta}{R^2}\sin\theta=\frac{2k\lambda}{R}$.`], r`$E=\frac{2kQ}{\pi R^2}$`, {
        takeaway: r`Arcos: use $dq=\lambda R\,d\theta$ e integre no ângulo.`,
      }),
      exm(r`Disco com $\sigma=1\,\mu$C/m² e $R=0{,}2$ m. Campo a $0{,}2$ m no eixo.`, r`$\frac{\sigma}{2\varepsilon_0}(1-\frac{1}{\sqrt2})$.`, [r`Com $z=R$: $\frac{z}{\sqrt{z^2+R^2}}=\frac{1}{\sqrt2}$, e $1-\frac{1}{\sqrt2}\approx0{,}293$.`, r`$\frac{10^{-6}}{1{,}77\times10^{-11}}\cdot0{,}293$.`], r`$\approx1{,}66\times10^4$ N/C`, {
        takeaway: r`$2\varepsilon_0\approx1{,}77\times10^{-11}$.`,
      }),
      exm(r`Barra de comprimento $L$ e carga $Q$. Campo no ponto a $d$ do centro, na mediatriz.`, r`Fio finito com $a=L/2$.`, [r`É o fio finito com $a=L/2$ e $\lambda=Q/L$.`, r`$E=\frac{2k\lambda(L/2)}{d\sqrt{L^2/4+d^2}}$.`], r`$E=\frac{kQ}{d\sqrt{d^2+L^2/4}}$`, {
        takeaway: r`Reaproveite resultados prontos trocando os parâmetros.`,
      }),
    ],
    [
      exm(r`Deduza o campo do disco integrando anéis.`, r`Anel de raio $r$: $dq=\sigma2\pi r\,dr$.`, [r`Cada anel dá o campo do anel com $Q\to dq$: $dE=\frac{kz\sigma2\pi r\,dr}{(z^2+r^2)^{3/2}}$.`, r`$\int_0^R=\pi k\sigma z\cdot\left[\frac{2}{z}-\frac{2}{\sqrt{z^2+R^2}}\right]$.`, r`Com $k=\frac{1}{4\pi\varepsilon_0}$, simplifica.`], r`$E=\frac{\sigma}{2\varepsilon_0}\left(1-\frac{z}{\sqrt{z^2+R^2}}\right)$`, {
        takeaway: r`Objeto 2D = soma de anéis; 3D = soma de discos ou cascas.`,
      }),
      exm(r`Plano infinito com um furo circular de raio $R$. Campo no eixo a $z$.`, r`Plano menos disco.`, [r`Superposição: plano cheio menos um disco que "tapa" o furo.`, r`$\frac{\sigma}{2\varepsilon_0}-\frac{\sigma}{2\varepsilon_0}\left(1-\frac{z}{\sqrt{z^2+R^2}}\right)$.`], r`$E=\frac{\sigma}{2\varepsilon_0}\frac{z}{\sqrt{z^2+R^2}}$`, {
        takeaway: r`Furo = objeto cheio menos o pedaço que falta.`,
      }),
      exm(r`Fio semi-infinito (de $0$ a $\infty$ no eixo $x$). Campo no ponto $(0,y)$: componentes.`, r`Integre de $0$ a $\infty$.`, [r`Sem simetria esquerda-direita, as componentes $x$ não se cancelam.`, r`$E_y=\frac{k\lambda}{y}$; $E_x=-\frac{k\lambda}{y}$.`], r`$|E_x|=|E_y|=k\lambda/y$: o campo faz $45°$ com o fio`, {
        takeaway: r`Fio semi-infinito: metade do $E_y$ do fio inteiro, mais um $E_x$ de mesmo módulo.`,
      }),
      exm(r`Casca hemisférica de raio $R$ com $\sigma$. Campo no centro.`, r`Anéis a ângulo $\theta$.`, [r`Picote em anéis de raio $R\sin\theta$ e largura $R\,d\theta$; só a componente ao longo do eixo sobra ($\cos\theta$).`, r`$dE=k\frac{\sigma2\pi R^2\sin\theta\,d\theta}{R^2}\cos\theta$.`, r`$\int_0^{\pi/2}\sin\theta\cos\theta\,d\theta=\frac12$.`], r`$E=\frac{\sigma}{4\varepsilon_0}$`, {
        takeaway: r`Superfícies esféricas: $dA=2\pi R^2\sin\theta\,d\theta$.`,
      }),
      exm(r`Por que o campo de um plano infinito não diminui com a distância?`, r`Quanto do plano "contribui" muda com $z$.`, [r`Ao se afastar, cada carga contribui menos, mas uma área maior contribui com componente perpendicular relevante; os efeitos se compensam exatamente.`], r`A perda com a distância é compensada pela área que contribui`, {
        takeaway: r`Plano infinito: campo uniforme, em qualquer distância.`,
      }),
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
      id: "fluxo",
      title: "Fluxo: quantas linhas atravessam",
      blocks: [
        {
          type: "text",
          text: r`Pense nas linhas de campo como "água" saindo das cargas positivas. O **fluxo** mede quanto campo atravessa uma superfície: campo forte, área grande e superfície de frente para o campo dão fluxo grande. Superfície "de lado" (paralela ao campo) não é atravessada: fluxo zero.`,
        },
        {
          type: "formula",
          title: "Fluxo por uma superfície plana",
          text: r`$$\Phi_E=EA\cos\theta$$ $\theta$ é o ângulo entre $\vec E$ e a **normal** da superfície (não a superfície em si).`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** o ângulo é com a **normal**. Campo perpendicular à placa ⟹ paralelo à normal ⟹ $\cos0°=1$, fluxo máximo. Muita gente usa o ângulo com a placa e troca seno por cosseno.`,
        },
      ],
    },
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
          type: "text",
          text: r`A lei vale **sempre**, mas só serve para **calcular** $E$ quando há simetria: você precisa escolher uma superfície fechada (a "gaussiana") onde $E$ seja constante e perpendicular a ela. Aí a integral vira $E\cdot A$ e é só isolar $E$.`,
        },
        {
          type: "list",
          items: [
            r`**Simetria esférica** (esferas, cascas, carga pontual): gaussiana esférica, $A=4\pi r^2$.`,
            r`**Simetria cilíndrica** (fios, cilindros longos): cilindro de raio $r$ e comprimento $L$; só a lateral conta, $A=2\pi rL$. As tampas têm fluxo zero.`,
            r`**Simetria plana** (planos infinitos): caixinha atravessando o plano; só as duas tampas contam, $A_{\text{total}}=2A$.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** fluxo zero **não** quer dizer campo zero. Uma superfície sem carga dentro tem fluxo nulo mesmo com cargas fora: as linhas que entram saem. E $Q_{int}$ é só a carga **dentro da gaussiana**, que pode ser uma parte da carga total (esfera maciça com $r<R$).`,
        },
      ],
    },
    {
      id: "resultados",
      title: "Resultados clássicos",
      blocks: [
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
          text: r`De onde vem o $\frac{kQr}{R^3}$? Dentro de uma esfera uniforme, a gaussiana de raio $r$ só "pega" a fração $\frac{r^3}{R^3}$ da carga. Então $E\cdot4\pi r^2=\frac{Q}{\varepsilon_0}\frac{r^3}{R^3}$, e o campo cresce **linearmente** de zero no centro até o máximo na superfície.`,
        },
        {
          type: "example",
          statement: r`Esfera maciça isolante de raio $R=10$ cm com $Q=1\,\mu$C uniforme. Campo a $5$ cm e a $20$ cm do centro.`,
          steps: [r`Dentro: $\frac{kQr}{R^3}=\frac{9\times10^3\cdot0{,}05}{10^{-3}}=4{,}5\times10^5$ N/C.`, r`Fora: $\frac{9\times10^3}{0{,}04}=2{,}25\times10^5$ N/C.`],
          answer: r`$4{,}5\times10^5$ N/C e $2{,}25\times10^5$ N/C`,
        },
      ],
    },
    {
      id: "condutores",
      title: "Condutores em equilíbrio",
      blocks: [
        {
          type: "text",
          text: r`**Condutor em equilíbrio:** $E=0$ dentro do material; toda carga em excesso fica na superfície; o campo logo fora é perpendicular e vale $\frac{\sigma}{\varepsilon_0}$. Uma cavidade sem carga dentro de um condutor tem campo nulo (gaiola de Faraday).`,
        },
        {
          type: "text",
          text: r`Por que $E=0$ dentro? Se houvesse campo, os elétrons livres se moveriam, e "equilíbrio" quer dizer que nada se move. Eles se rearranjam até cancelar o campo interno. Daí sai o resto: uma gaussiana dentro do metal tem $E=0$, então não tem carga dentro: a carga vai toda para a superfície.`,
        },
        {
          type: "warning",
          text: r`Carga $+q$ dentro de uma cavidade de uma casca condutora: a parede **interna** fica com $-q$ (para zerar o campo no metal) e a **externa** recebe o resto. É a pergunta mais cobrada de Gauss com condutores.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Fluxo através de uma superfície fechada com $8{,}85\times10^{-12}$ C dentro.`, r`$Q/\varepsilon_0$.`, [r`$\Phi=\frac{8{,}85\times10^{-12}}{8{,}85\times10^{-12}}$.`, r`$1$.`], r`$1$ N·m²/C`, {
        takeaway: r`Fluxo por superfície fechada: $Q_{int}/\varepsilon_0$, qualquer que seja a forma.`,
      }),
      exm(r`Fluxo por uma superfície fechada sem carga dentro (mas com cargas fora).`, r`Só a interna conta.`, [r`Cada linha das cargas de fora que entra na superfície também sai.`, r`Zero.`], r`Zero`, {
        pitfalls: [r`Concluir que o campo é zero: o fluxo é zero, o campo não.`],
        takeaway: r`Cargas de fora não mudam o fluxo total.`,
      }),
      exm(r`Campo dentro de uma casca esférica carregada.`, r`Gaussiana interna sem carga.`, [r`Gaussiana esférica dentro da casca: $Q_{int}=0$; por simetria $E$ seria igual em toda ela, então $E\cdot4\pi r^2=0$.`, r`Zero.`], r`Zero`, {
        takeaway: r`Dentro de casca esférica uniforme: $E=0$.`,
      }),
      exm(r`Onde fica a carga em excesso de um condutor em equilíbrio?`, r`$E=0$ dentro.`, [r`Gaussiana logo abaixo da superfície, dentro do metal: $E=0$, então $Q_{int}=0$.`, r`Na superfície.`], r`Na superfície`, {
        takeaway: r`Condutor: carga só na superfície.`,
      }),
      exm(r`Campo uniforme de $100$ N/C perpendicular a uma área de $2$ m². Fluxo?`, r`$EA$.`, [r`Perpendicular à área = paralelo à normal: $\cos0°=1$.`, r`$\Phi=100\cdot2=200$.`], r`$200$ N·m²/C`, {
        takeaway: r`Fluxo máximo quando o campo "fura" a superfície de frente.`,
      }),
    ],
    [
      exm(r`Mesmo campo fazendo $60°$ com a normal.`, r`$EA\cos\theta$.`, [r`$\Phi=100\cdot2\cdot\cos60°$.`, r`$100$.`], r`$100$ N·m²/C`, {
        pitfalls: [r`Usar $\sin60°$: o ângulo dado já é com a normal.`],
        takeaway: r`$\Phi=EA\cos\theta$, $\theta$ medido da normal.`,
      }),
      exm(r`Carga $q$ no centro de um cubo. Fluxo por uma face?`, r`Seis faces iguais.`, [r`Fluxo total: $\frac{q}{\varepsilon_0}$. Por simetria, as seis faces recebem o mesmo.`, r`$\frac{q}{6\varepsilon_0}$.`], r`$q/(6\varepsilon_0)$`, {
        takeaway: r`Gauss + simetria dispensa integrar.`,
      }),
      exm(r`Cilindro longo com $\lambda=2\,\mu$C/m. Campo a $0{,}5$ m.`, r`$\frac{2k\lambda}{r}$.`, [r`$2k\lambda=2\cdot9\times10^9\cdot2\times10^{-6}=36\times10^3$.`, r`$\frac{36\times10^3}{0{,}5}$.`], r`$7{,}2\times10^4$ N/C`, {
        takeaway: r`Fora de um cilindro, o campo é o de um fio no eixo.`,
      }),
      exm(r`Campo logo fora de um condutor com $\sigma=8{,}85$ nC/m².`, r`$\sigma/\varepsilon_0$.`, [r`$E=\frac{8{,}85\times10^{-9}}{8{,}85\times10^{-12}}$.`, r`$1000$.`], r`$1000$ N/C`, {
        pitfalls: [r`Usar $\sigma/(2\varepsilon_0)$ do plano isolado: no condutor o campo dentro é zero e todo o fluxo sai por um lado.`],
        takeaway: r`Logo fora de condutor: $\sigma/\varepsilon_0$.`,
      }),
      exm(r`Esfera maciça uniforme: em que raio interno o campo é metade do campo na superfície?`, r`$E\propto r$ dentro.`, [r`Dentro, $E=\frac{kQr}{R^3}$ cresce linearmente com $r$.`, r`$r=R/2$.`], r`$r=R/2$`, {
        takeaway: r`Esfera uniforme: $E$ linear dentro, $1/r^2$ fora.`,
      }),
    ],
    [
      exm(r`Casca condutora (raios $a<b$) sem carga líquida com $+q$ no centro. Cargas nas superfícies?`, r`$E=0$ no metal.`, [r`Gaussiana dentro do metal: $E=0$, então a carga dentro dela é zero. Logo a parede interna precisa ter $-q$.`, r`Interna: $-q$; externa: $+q$.`], r`$-q$ na interna e $+q$ na externa`, {
        takeaway: r`A parede interna sempre "espelha" a carga da cavidade com sinal trocado.`,
      }),
      exm(r`Cilindro maciço de raio $R$ com $\rho$ uniforme. Campo dentro.`, r`Gaussiana cilíndrica de raio $r$.`, [r`Carga dentro da gaussiana: $\rho\pi r^2L$. Fluxo: só pela lateral.`, r`$E\cdot2\pi rL=\frac{\rho\pi r^2L}{\varepsilon_0}$.`], r`$E=\frac{\rho r}{2\varepsilon_0}$`, {
        takeaway: r`O comprimento $L$ da gaussiana sempre cancela.`,
      }),
      exm(r`Placa isolante infinita de espessura $d$ com $\rho$ uniforme. Campo dentro, a $x$ do plano central.`, r`Gaussiana simétrica.`, [r`Caixinha com tampas em $\pm x$: fluxo pelas duas tampas, carga $\rho\cdot2xA$ dentro.`, r`$2EA=\frac{\rho2xA}{\varepsilon_0}$.`], r`$E=\frac{\rho x}{\varepsilon_0}$`, {
        takeaway: r`Simetria plana: gaussiana em caixa, só as tampas contam.`,
      }),
      exm(r`Esfera com $\rho=\rho_0\frac{r}{R}$. Campo dentro.`, r`$Q_{int}=\int_0^r\rho_0\frac{r'}{R}4\pi r'^2dr'$.`, [r`Densidade variável: a carga interna precisa de integral em cascas.`, r`$Q_{int}=\frac{\pi\rho_0r^4}{R}$; $E4\pi r^2=\frac{Q_{int}}{\varepsilon_0}$.`], r`$E=\frac{\rho_0r^2}{4\varepsilon_0R}$`, {
        pitfalls: [r`Fazer $Q_{int}=\rho\cdot\frac43\pi r^3$: isso só vale para $\rho$ constante.`],
        takeaway: r`$\rho$ variável: $Q_{int}=\int\rho\,4\pi r^2dr$.`,
      }),
      exm(r`Campo da Terra perto da superfície é $\sim150$ N/C para baixo. Carga da Terra ($R=6{,}4\times10^6$ m)?`, r`$E=\frac{kQ}{R^2}$.`, [r`Campo para baixo = apontando para dentro: carga negativa.`, r`$Q=\frac{150\cdot4{,}1\times10^{13}}{9\times10^9}$.`], r`$\approx-6{,}8\times10^5$ C`, {
        takeaway: r`Sentido do campo dá o sinal: para dentro, negativa.`,
      }),
    ],
    [
      exm(r`Esfera com cavidade esférica descentrada (carga $\rho$ uniforme fora da cavidade). Mostre que o campo na cavidade é uniforme.`, r`Esfera cheia menos esfera da cavidade.`, [r`Esfera cheia com $+\rho$ mais uma esfera na cavidade com $-\rho$. Dentro de esfera uniforme, $\vec E=\frac{\rho}{3\varepsilon_0}\vec r$.`, r`$\vec E=\frac{\rho}{3\varepsilon_0}\vec r-\frac{\rho}{3\varepsilon_0}(\vec r-\vec a)$.`], r`$\vec E=\frac{\rho\vec a}{3\varepsilon_0}$, uniforme`, {
        takeaway: r`Buraco = carga negativa sobreposta.`,
      }),
      exm(r`Por que dentro de um carro você fica protegido de raios?`, r`Gaiola de Faraday.`, [r`A carga corre pela lataria (condutor) e o campo dentro fica praticamente nulo.`], r`A lataria age como gaiola de Faraday`, {
        pitfalls: [r`Achar que são os pneus de borracha: o raio atravessa quilômetros de ar, não vai parar em pneu.`],
        takeaway: r`Casca condutora blinda o interior.`,
      }),
      exm(r`Mostre a lei de Gauss para uma carga pontual no centro de uma esfera.`, r`$E$ constante e radial.`, [r`Na esfera, $E$ tem o mesmo módulo e é paralelo à normal em todo ponto.`, r`$\oint E\,dA=\frac{kq}{r^2}4\pi r^2=\frac{q}{\varepsilon_0}$.`], r`$\Phi=q/\varepsilon_0$, independente do raio`, {
        takeaway: r`A área cresce com $r^2$ e o campo cai com $1/r^2$: o fluxo fica igual.`,
      }),
      exm(r`Coaxial: fio interno com $+\lambda$ e cilindro externo com $-\lambda$. Campo entre e fora.`, r`Gaussiana cilíndrica.`, [r`Entre: só $+\lambda$ dentro; fora: carga total zero.`, r`Entre: $E\cdot2\pi rL=\frac{\lambda L}{\varepsilon_0}$.`], r`$\frac{\lambda}{2\pi\varepsilon_0r}$ entre e zero fora`, {
        takeaway: r`Cabo coaxial: o campo fica preso entre os condutores.`,
      }),
      exm(r`Lei de Gauss na forma diferencial: $\nabla\cdot\vec E=\frac{\rho}{\varepsilon_0}$. Ache $\rho$ para $\vec E=ax\hat i$.`, r`Divergente.`, [r`$\nabla\cdot\vec E=\frac{\partial(ax)}{\partial x}$.`, r`$\nabla\cdot\vec E=a$.`], r`$\rho=\varepsilon_0a$ (uniforme)`, {
        takeaway: r`Divergente do campo = onde há carga.`,
      }),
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
      id: "ideia",
      title: "Potencial é \"altura\" elétrica",
      blocks: [
        {
          type: "text",
          text: r`Lembre da gravidade: uma bola no alto tem energia potencial $mgh$ e, solta, desce. O potencial elétrico $V$ é a "altura" para cargas: uma carga **positiva** tende a ir do potencial alto para o baixo, como a bola ladeira abaixo. Uma **negativa** faz o contrário: "sobe".`,
        },
        {
          type: "formula",
          title: "Energia e potencial",
          text: r`$$U=k\frac{q_1q_2}{r},\qquad V=\frac{U}{q_0},\qquad V_{pontual}=k\frac qr$$ Potencial é escalar: some com sinal, sem vetores. Unidade: volt ($1$ V $=1$ J/C).`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** aqui o **sinal entra** na conta. Em campo e força você usa $|q|$ e decide o sentido pelo desenho; no potencial você usa $q$ **com sinal** e soma números. Carga negativa dá potencial negativo. E é $1/r$, não $1/r^2$.`,
        },
        {
          type: "text",
          text: r`Por que potencial é útil? Porque somar números é muito mais fácil que somar vetores. Muitas vezes é melhor calcular $V$ primeiro e depois tirar $E$ dele.`,
        },
      ],
    },
    {
      id: "relacao",
      title: "Relação entre E e V",
      blocks: [
        {
          type: "formula",
          title: "Relação com o campo",
          text: r`$$V_B-V_A=-\int_A^B\vec E\cdot d\vec l,\qquad \vec E=-\nabla V,\qquad \text{campo uniforme: }\Delta V=-Ed$$ O campo aponta para onde $V$ diminui e é perpendicular às equipotenciais.`,
        },
        {
          type: "text",
          text: r`Leitura prática: andando **a favor** do campo, o potencial **cai**. O campo é a "inclinação da ladeira": onde $V$ varia rápido com a posição, o campo é forte. Por isso a unidade de campo também é V/m.`,
        },
        {
          type: "warning",
          text: r`Campo zero **não** significa potencial zero, e vice-versa. No centro de um anel carregado, $E=0$ mas $V=\frac{kQ}{R}\neq0$. No meio de um dipolo, $V=0$ mas $E\neq0$. Um fala da inclinação, o outro da altura.`,
        },
      ],
    },
    {
      id: "energia",
      title: "Energia e condutores",
      blocks: [
        {
          type: "text",
          text: r`Um condutor em equilíbrio é **equipotencial**. Energia ganha por uma carga acelerada: $\Delta K=-q\Delta V$. Um elétron-volt: $1$ eV $=1{,}6\times10^{-19}$ J.`,
        },
        {
          type: "text",
          text: r`Para **montar** um sistema de várias cargas trazidas do infinito, a energia é a soma de $\frac{kq_iq_j}{r_{ij}}$ sobre **cada par**, contado uma vez só. Três cargas: três pares. Quatro: seis pares.`,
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
      exm(r`Potencial a $0{,}3$ m de $1$ nC.`, r`$kq/r$.`, [r`$kq=9\times10^9\cdot10^{-9}=9$.`, r`$\frac{9}{0{,}3}$.`], r`$30$ V`, {
        takeaway: r`$k\cdot1$ nC $=9$ V·m: atalho útil.`,
      }),
      exm(r`Energia de $2\,\mu$C num ponto a $100$ V.`, r`$qV$.`, [r`$U=qV=2\times10^{-6}\cdot100$.`, r`$2\times10^{-4}$.`], r`$2\times10^{-4}$ J`, {
        takeaway: r`$U=qV$.`,
      }),
      exm(r`Campo uniforme de $500$ V/m: diferença de potencial em $4$ cm ao longo do campo.`, r`$Ed$.`, [r`$|\Delta V|=Ed=500\cdot0{,}04$.`, r`$20$.`], r`$20$ V (cai no sentido do campo)`, {
        takeaway: r`A favor do campo, o potencial cai.`,
      }),
      exm(r`Potencial é escalar ou vetor?`, r`Energia por carga.`, [r`Energia é um número, sem direção; dividida por carga, continua número.`, r`Escalar.`], r`Escalar`, {
        takeaway: r`Potenciais de várias cargas se somam como números, com sinal.`,
      }),
      exm(r`Elétron acelerado por $100$ V. Energia ganha?`, r`$eV$.`, [r`$\Delta K=e\cdot\Delta V$: por definição, $1$ eV para cada volt.`, r`$100$ eV.`, r`Em joules: $100\cdot1{,}6\times10^{-19}$.`], r`$100$ eV $=1{,}6\times10^{-17}$ J`, {
        takeaway: r`Carga $e$ atravessando $V$ volts ganha $V$ elétron-volts.`,
      }),
    ],
    [
      exm(r`Velocidade do elétron acelerado por $100$ V a partir do repouso.`, r`$\frac12mv^2=eV$.`, [r`Toda a energia $eV=1{,}6\times10^{-17}$ J vira cinética.`, r`$v=\sqrt{\frac{2\cdot1{,}6\times10^{-17}}{9{,}11\times10^{-31}}}$.`], r`$\approx5{,}9\times10^6$ m/s`, {
        takeaway: r`$v=\sqrt{2qV/m}$.`,
      }),
      exm(r`Energia potencial de duas cargas de $+1\,\mu$C a $1$ cm.`, r`$kq^2/r$.`, [r`$kq^2=9\times10^9\cdot10^{-12}=9\times10^{-3}$.`, r`$\frac{9\times10^{-3}}{0{,}01}$.`], r`$0{,}9$ J`, {
        takeaway: r`$U>0$: mesmo sinal, foi preciso trabalho para aproximar.`,
      }),
      exm(r`Potencial no centro de um quadrado de lado $a$ com $+q$ nos quatro cantos.`, r`Distância $a/\sqrt2$.`, [r`Do centro a cada canto: metade da diagonal, $\frac{a\sqrt2}{2}=\frac{a}{\sqrt2}$.`, r`Cada carga dá $\frac{kq\sqrt2}{a}$; são quatro iguais: $4\frac{kq\sqrt2}{a}$.`], r`$\frac{4\sqrt2\,kq}{a}$`, {
        takeaway: r`Potencial: só some números, sem se preocupar com direções.`,
      }),
      exm(r`Mesmo quadrado com $+q,-q,+q,-q$ alternados. Potencial e campo no centro?`, r`Some e use simetria.`, [r`Mesma distância, duas $+$ e duas $-$: os potenciais somam zero.`, r`Campos: cada carga tem a oposta (mesmo sinal) no canto diagonal, e os campos delas se cancelam.`], r`$V=0$ e $E=0$`, {
        takeaway: r`$V$ e $E$ são independentes: um ser zero não garante o outro (aqui ambos são).`,
      }),
      exm(r`$V=3x^2-2y$ (SI). Campo em $(1,1)$.`, r`$-\nabla V$.`, [r`$\nabla V=(6x,\,-2)$.`, r`$-(6x\hat i-2\hat j)$.`, r`Em $x=1$: $-6\hat i+2\hat j$.`], r`$-6\hat i+2\hat j$ V/m`, {
        pitfalls: [r`Esquecer o sinal de menos em $\vec E=-\nabla V$.`],
        takeaway: r`$\vec E=-\nabla V$: derive e troque o sinal.`,
      }),
    ],
    [
      exm(r`Trabalho para montar três cargas de $1\,\mu$C nos vértices de um triângulo equilátero de $0{,}1$ m.`, r`Soma dos três pares.`, [r`Três pares, todos com $r=0{,}1$ m: cada um vale $\frac{9\times10^{-3}}{0{,}1}=0{,}09$ J.`, r`$3\cdot\frac{9\times10^{-3}}{0{,}1}$.`], r`$0{,}27$ J`, {
        takeaway: r`Energia de montagem: some sobre os pares.`,
      }),
      exm(r`Potencial no eixo de um anel ($Q$, $R$) a uma distância $z$.`, r`Todos os pontos à mesma distância.`, [r`Todos os pedacinhos estão a $\sqrt{z^2+R^2}$ do ponto; como $V$ é escalar, basta somar as cargas.`, r`$\frac{kQ}{\sqrt{z^2+R^2}}$.`], r`$V=\frac{kQ}{\sqrt{z^2+R^2}}$`, {
        takeaway: r`Potencial do anel sai sem integral: mesma distância para todo pedaço.`,
      }),
      exm(r`Derive o potencial do anel para achar o campo.`, r`$E_z=-\frac{dV}{dz}$.`, [r`$-\frac{d}{dz}kQ(z^2+R^2)^{-1/2}=kQz(z^2+R^2)^{-3/2}$.`, r`$kQz(z^2+R^2)^{-3/2}$.`], r`$E=\frac{kQz}{(z^2+R^2)^{3/2}}$`, {
        takeaway: r`Calcular $V$ e derivar costuma ser mais fácil que integrar o campo vetorial.`,
      }),
      exm(r`Esfera condutora de $R=10$ cm a $9000$ V. Carga?`, r`$V=kQ/R$.`, [r`$Q=\frac{VR}{k}=\frac{9000\cdot0{,}1}{9\times10^9}$.`, r`$Q=\frac{900}{9\times10^9}$.`], r`$100$ nC`, {
        takeaway: r`Esfera condutora: $V=kQ/R$ na superfície e em todo o interior.`,
      }),
      exm(r`Duas esferas condutoras ($R$ e $2R$) longe uma da outra são ligadas por fio com carga total $Q$. Carga em cada?`, r`Mesmo potencial: $\frac{q_1}{R}=\frac{q_2}{2R}$.`, [r`Ligadas por fio, viram um só condutor: mesmo potencial.`, r`$q_2=2q_1$; $q_1+q_2=Q$.`], r`$Q/3$ na menor e $2Q/3$ na maior`, {
        takeaway: r`Condutores ligados: mesmo $V$, carga proporcional ao raio.`,
      }),
    ],
    [
      exm(r`No caso anterior, compare as densidades superficiais.`, r`$\sigma=\frac{q}{4\pi R^2}$.`, [r`$\sigma_1\propto\frac{1}{R^2}$, $\sigma_2\propto\frac{2}{4R^2}$.`, r`A menor tem o dobro da densidade.`], r`$\sigma_1=2\sigma_2$: pontas finas concentram carga (para-raios)`, {
        takeaway: r`Curvatura maior (raio menor) ⟹ mais carga por área e campo mais forte.`,
      }),
      exm(r`Potencial de uma esfera maciça uniforme dentro dela ($r<R$).`, r`Integre o campo de fora para dentro.`, [r`Na superfície, $V=\frac{kQ}{R}$. Entrando, some $-\int\vec E\cdot d\vec l$ com o campo interno $\frac{kQr}{R^3}$.`, r`$V(r)=\frac{kQ}{R}+\int_r^R\frac{kQr'}{R^3}dr'$.`], r`$V=\frac{kQ}{2R^3}(3R^2-r^2)$`, {
        takeaway: r`No centro, $V=\frac32\frac{kQ}{R}$: maior que na superfície.`,
      }),
      exm(r`Potencial de um fio infinito: por que não dá para pôr $V=0$ no infinito?`, r`$\int\frac{dr}{r}$ diverge.`, [r`$V(r)=-2k\lambda\ln r+C$ diverge em $r\to\infty$.`, r`A carga também vai ao infinito, então a referência usual não funciona.`], r`O logaritmo diverge; escolhe-se outra referência`, {
        takeaway: r`Só diferenças de potencial têm sentido físico.`,
      }),
      exm(r`Energia armazenada numa esfera condutora de carga $Q$ e raio $R$.`, r`$U=\frac12QV$.`, [r`O $\frac12$ aparece porque o potencial cresce de $0$ a $V$ enquanto a carga é trazida.`, r`$\frac12Q\frac{kQ}{R}$.`], r`$U=\frac{kQ^2}{2R}$`, {
        takeaway: r`Energia de carregar um condutor: $\frac12QV$.`,
      }),
      exm(r`Potencial de um dipolo longe: mostre que $V=\frac{kp\cos\theta}{r^2}$.`, r`$r_\pm\approx r\mp\frac d2\cos\theta$.`, [r`$kq\left(\frac1{r_+}-\frac1{r_-}\right)\approx\frac{kqd\cos\theta}{r^2}$.`, r`Com $p=qd$.`], r`$V=kp\cos\theta/r^2$`, {
        takeaway: r`Dipolo: $V\propto1/r^2$ e $E\propto1/r^3$.`,
      }),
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
      title: "O que é capacitância",
      blocks: [
        {
          type: "text",
          text: r`Um capacitor são dois condutores separados (por ar ou isolante) que guardam cargas $+Q$ e $-Q$. Quanto mais carga você põe, maior a tensão entre eles, sempre na mesma proporção. Essa proporção é a **capacitância**: quanta carga cabe por volt. Ela depende **só da geometria** (e do material entre as placas), não de $Q$ nem de $V$.`,
        },
        {
          type: "formula",
          title: "Capacitância",
          text: r`$$C=\frac QV,\qquad C_{placas}=\frac{\varepsilon_0A}{d},\qquad C_{esfera}=4\pi\varepsilon_0R$$ Unidade: farad ($1$ F $=1$ C/V).`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "dobrei a tensão, a capacitância dobrou?" Não: dobra a **carga**. $C$ só muda se você mexer em $A$, $d$ ou no dielétrico. E $1$ F é enorme: na prática aparecem $\mu$F, nF e pF.`,
        },
      ],
    },
    {
      id: "associacoes",
      title: "Associações",
      blocks: [
        {
          type: "formula",
          title: "Associações",
          text: r`$$\text{paralelo: }C_{eq}=C_1+C_2,\qquad \text{série: }\frac1{C_{eq}}=\frac1{C_1}+\frac1{C_2}$$ Em paralelo, mesma tensão; em série, mesma carga.`,
        },
        {
          type: "warning",
          text: r`É o **contrário** dos resistores! Capacitor em paralelo soma direto (é como aumentar a área das placas); em série, soma os inversos (é como aumentar a distância). Para dois em série: $C_{eq}=\frac{C_1C_2}{C_1+C_2}$.`,
        },
        {
          type: "text",
          text: r`Em série, todos têm a **mesma carga** $Q$, e a tensão se divide **ao contrário** da capacitância: o menor capacitor fica com a maior tensão ($V_i=Q/C_i$).`,
        },
      ],
    },
    {
      id: "energia",
      title: "Energia e dielétricos",
      blocks: [
        {
          type: "formula",
          title: "Energia e dielétrico",
          text: r`$$U=\frac12CV^2=\frac{Q^2}{2C},\qquad u=\frac12\varepsilon_0E^2,\qquad C=\kappa C_0$$ O dielétrico de constante $\kappa$ multiplica a capacitância.`,
        },
        {
          type: "text",
          text: r`**Ligado ou desligado da bateria?** Essa é a pergunta que decide tudo. **Ligado:** $V$ fica fixo (a bateria garante); use $U=\frac12CV^2$. **Desligado:** $Q$ fica fixo (não tem para onde ir); use $U=\frac{Q^2}{2C}$. Escolher a fórmula com a grandeza que **não muda** evita erro de sinal.`,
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
      exm(r`$10\,\mu$F a $12$ V. Carga?`, r`$CV$.`, [r`$Q=CV=10\,\mu\text{F}\cdot12$ V.`, r`$120\,\mu$C.`], r`$120\,\mu$C`, {
        takeaway: r`$Q=CV$; $\mu$F vezes V dá $\mu$C.`,
      }),
      exm(r`$4$ e $6\,\mu$F em paralelo.`, r`Some.`, [r`Paralelo de capacitores soma direto: $4+6$.`, r`$10$.`], r`$10\,\mu$F`, {
        takeaway: r`Capacitor em paralelo: soma.`,
      }),
      exm(r`$3$ e $6\,\mu$F em série.`, r`Produto/soma.`, [r`$C_{eq}=\frac{3\cdot6}{3+6}$.`, r`$\frac{18}{9}$.`], r`$2\,\mu$F`, {
        pitfalls: [r`Somar $3+6=9$: isso é paralelo.`],
        takeaway: r`Série: o equivalente é menor que o menor.`,
      }),
      exm(r`Energia em $2\,\mu$F a $100$ V.`, r`$\frac12CV^2$.`, [r`$U=\frac12\cdot2\times10^{-6}\cdot100^2$.`, r`$10^{-6}\cdot10^4$.`], r`$10$ mJ`, {
        takeaway: r`$U=\frac12CV^2$.`,
      }),
      exm(r`Distância entre as placas dobra: capacitância?`, r`$1/d$.`, [r`$C=\frac{\varepsilon_0A}{d}$: $d$ no denominador.`, r`Metade.`], r`Cai pela metade`, {
        takeaway: r`Placas mais próximas ⟹ capacitância maior.`,
      }),
    ],
    [
      exm(r`Capacitor com dielétrico $\kappa=4$: antes $5$ pF, depois?`, r`$\kappa C_0$.`, [r`$C=4\cdot5$.`, r`$20$.`], r`$20$ pF`, {
        takeaway: r`Dielétrico multiplica $C$ por $\kappa$.`,
      }),
      exm(r`Capacitância da Terra como esfera ($R=6{,}4\times10^6$ m).`, r`$4\pi\varepsilon_0R$.`, [r`$4\pi\varepsilon_0=\frac{1}{k}$, então $C=\frac{R}{k}$.`, r`$\frac{6{,}4\times10^6}{9\times10^9}$.`], r`$\approx0{,}71$ mF`, {
        takeaway: r`Até a Terra tem menos de $1$ mF: farad é uma unidade enorme.`,
      }),
      exm(r`$2$, $3$ e $6\,\mu$F em série com $12$ V. Carga e tensão em cada?`, r`$C_{eq}=1\,\mu$F.`, [r`$\frac{1}{C_{eq}}=\frac12+\frac13+\frac16=1$, então $C_{eq}=1\,\mu$F.`, r`$Q=12\,\mu$C; $V=6$, $4$, $2$ V.`, r`Confira: $6+4+2=12$ V.`], r`$12\,\mu$C; $6$, $4$ e $2$ V`, {
        takeaway: r`Série: mesma carga; o menor capacitor pega a maior tensão.`,
      }),
      exm(r`Área de placas a $1$ mm para $1$ F.`, r`$A=\frac{Cd}{\varepsilon_0}$.`, [r`Isolando $A$ de $C=\frac{\varepsilon_0A}{d}$.`, r`$\frac{10^{-3}}{8{,}85\times10^{-12}}$.`], r`$\approx1{,}1\times10^8$ m² (um quadrado de $10$ km de lado)`, {
        takeaway: r`Supercapacitores usam materiais porosos e distâncias atômicas para chegar a farads.`,
      }),
      exm(r`Densidade de energia num campo de $10^6$ V/m no ar.`, r`$\frac12\varepsilon_0E^2$.`, [r`$u=\frac12\varepsilon_0E^2$.`, r`$0{,}5\cdot8{,}85\times10^{-12}\cdot10^{12}$.`], r`$\approx4{,}4$ J/m³`, {
        takeaway: r`A energia fica guardada no **campo**, entre as placas.`,
      }),
    ],
    [
      exm(r`Capacitor carregado e desligado da bateria; as placas são afastadas ao dobro. O que acontece com $Q$, $V$ e $U$?`, r`$Q$ fica.`, [r`Desligado: a carga não tem para onde ir, $Q$ fixo.`, r`$C$ cai à metade; $V$ dobra; $U=\frac{Q^2}{2C}$ dobra.`], r`$Q$ igual, $V$ e $U$ dobram (o trabalho de afastar vira energia)`, {
        pitfalls: [r`Usar $\frac12CV^2$ com $V$ fixo: aqui é $Q$ que fica fixo.`],
        takeaway: r`Desligado ⟹ $Q$ constante ⟹ use $Q^2/2C$.`,
      }),
      exm(r`Mesmo afastamento, mas ligado à bateria.`, r`$V$ fica.`, [r`Ligado: a bateria mantém $V$.`, r`$C$ cai à metade; $Q$ cai à metade; $U$ cai à metade.`], r`$V$ igual; $Q$ e $U$ caem à metade`, {
        takeaway: r`Ligado ⟹ $V$ constante ⟹ use $\frac12CV^2$.`,
      }),
      exm(r`$C_1=2\,\mu$F carregado a $100$ V é ligado a $C_2=3\,\mu$F descarregado. Tensão final e energia perdida?`, r`Carga conserva.`, [r`Carga inicial: $Q=2\cdot100=200\,\mu$C, que se divide até as tensões ficarem iguais (eles ficam em paralelo).`, r`$V=\frac{200}{5}=40$ V.`, r`$U_i=10$ mJ; $U_f=\frac12\cdot5\times10^{-6}\cdot1600=4$ mJ.`], r`$40$ V; perde $6$ mJ`, {
        understand: r`A carga se conserva, a energia não: parte vira calor nos fios e radiação.`,
        takeaway: r`Ligar capacitores: conserve a **carga**, nunca a energia.`,
      }),
      exm(r`Capacitor esférico de raios $a$ e $b$.`, r`$V=kQ\left(\frac1a-\frac1b\right)$.`, [r`Entre as esferas, o campo é o de uma carga pontual $Q$; integrando de $a$ a $b$ sai $V$.`, r`$C=\frac{Q}{V}$.`], r`$C=4\pi\varepsilon_0\frac{ab}{b-a}$`, {
        takeaway: r`Receita geral: suponha $Q$, ache $E$ por Gauss, integre para $V$, faça $Q/V$.`,
      }),
      exm(r`Capacitor cilíndrico (coaxial) de comprimento $L$, raios $a$ e $b$.`, r`$V=\frac{\lambda}{2\pi\varepsilon_0}\ln\frac ba$.`, [r`Campo entre os cilindros: $\frac{\lambda}{2\pi\varepsilon_0r}$; integrando de $a$ a $b$ aparece o logaritmo.`, r`$C=\frac{\lambda L}{V}$.`], r`$C=\frac{2\pi\varepsilon_0L}{\ln(b/a)}$`, {
        takeaway: r`Mesma receita: $Q\to E\to V\to C$.`,
      }),
    ],
    [
      exm(r`Placa metálica de espessura $t$ inserida no meio de um capacitor de placas a $d$. Nova capacitância?`, r`Dois capacitores em série com espaços somando $d-t$.`, [r`Dentro do metal $E=0$: é como se a distância efetiva fosse só o ar restante.`, r`$C=\frac{\varepsilon_0A}{d-t}$.`], r`$\frac{\varepsilon_0A}{d-t}$ (independe da posição)`, {
        takeaway: r`Placa metálica "encurta" a distância entre as placas.`,
      }),
      exm(r`Dielétrico $\kappa$ ocupando metade da área das placas. Capacitância?`, r`Dois em paralelo.`, [r`Lado a lado, sob a mesma tensão: paralelo. Cada um com área $A/2$.`, r`$\frac{\varepsilon_0A}{2d}(1+\kappa)$.`], r`$C=C_0\frac{1+\kappa}{2}$`, {
        takeaway: r`Dielétrico dividindo a **área** ⟹ paralelo.`,
      }),
      exm(r`Dielétrico $\kappa$ ocupando metade da distância entre as placas.`, r`Dois em série.`, [r`Empilhados, com a mesma carga: série. Cada um com distância $d/2$.`, r`$\frac{1}{C}=\frac{d/2}{\varepsilon_0A}+\frac{d/2}{\kappa\varepsilon_0A}$.`], r`$C=C_0\frac{2\kappa}{1+\kappa}$`, {
        takeaway: r`Dielétrico dividindo a **distância** ⟹ série.`,
      }),
      exm(r`Força entre as placas de um capacitor com carga $Q$ e área $A$.`, r`$F=-\frac{dU}{dx}$ com $Q$ fixo.`, [r`Com $Q$ fixo e distância $x$: $C=\frac{\varepsilon_0A}{x}$.`, r`$U=\frac{Q^2x}{2\varepsilon_0A}$.`, r`$U$ cresce com $x$: as placas querem se aproximar.`], r`$F=\frac{Q^2}{2\varepsilon_0A}$ (atrativa)`, {
        takeaway: r`Força a partir da energia: $F=-dU/dx$.`,
      }),
      exm(r`Mostre que a energia de um capacitor de placas é $u\cdot$volume, com $u=\frac12\varepsilon_0E^2$.`, r`$U=\frac12CV^2$ com $V=Ed$.`, [r`$\frac12\frac{\varepsilon_0A}{d}E^2d^2=\frac12\varepsilon_0E^2(Ad)$.`, r`$Ad$ é o volume entre as placas.`], r`$U=\frac12\varepsilon_0E^2\cdot Ad$`, {
        takeaway: r`Energia elétrica = densidade $\frac12\varepsilon_0E^2$ vezes volume.`,
      }),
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
      title: "Corrente: carga por tempo",
      blocks: [
        {
          type: "text",
          text: r`Imagine que você fica parado olhando uma seção do fio e conta quanta carga passa por segundo. Isso é a **corrente**. $1$ A quer dizer $1$ C por segundo, ou seja, uns $6\times10^{18}$ elétrons atravessando a seção a cada segundo.`,
        },
        {
          type: "formula",
          title: "Corrente e deriva",
          text: r`$$i=\frac{dq}{dt},\qquad J=\frac iA=nqv_d$$ $n$ é o número de portadores por volume e $v_d$ a velocidade de deriva. Unidade: ampère ($1$ A $=1$ C/s).`,
        },
        {
          type: "list",
          items: [
            r`Corrente constante: $q=it$. Corrente variando: $q=\int i\,dt$ (área sob o gráfico $i\times t$).`,
            r`**Densidade de corrente** $J$: corrente por área. Mesma corrente num fio mais fino ⟹ $J$ maior.`,
            r`Bateria em "Ah" (ampère-hora) mede **carga**, não corrente: $1$ Ah $=3600$ C.`,
          ],
        },
      ],
    },
    {
      id: "deriva",
      title: "Sentido e velocidade de deriva",
      blocks: [
        {
          type: "text",
          text: r`O **sentido convencional** da corrente é o de movimento das cargas positivas; nos metais, os elétrons andam ao contrário. A velocidade de deriva é minúscula (frações de mm/s), mas o sinal elétrico se propaga perto da velocidade da luz: os elétrons em todo o fio começam a se mover quase juntos.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "se o elétron anda a $0{,}1$ mm/s, por que a luz acende na hora?" Porque o fio já está **cheio** de elétrons. Ligar o interruptor é como abrir uma mangueira já cheia de água: a água sai na hora na ponta, mesmo que cada gota ande devagar. O que corre rápido é o campo elétrico, não os elétrons.`,
        },
        {
          type: "example",
          statement: r`Fio de cobre de $1$ mm² com $2$ A ($n=8{,}5\times10^{28}$ m⁻³). Velocidade de deriva?`,
          steps: [r`$v_d=\frac{i}{nqA}=\frac{2}{8{,}5\times10^{28}\cdot1{,}6\times10^{-19}\cdot10^{-6}}$.`],
          answer: r`$\approx1{,}5\times10^{-4}$ m/s ($0{,}15$ mm/s)`,
        },
        {
          type: "text",
          text: r`Em regime estacionário, a **mesma corrente** passa por todas as seções do fio, fino ou grosso (a carga não se acumula no caminho). O que muda com a área é $J$ e $v_d$: no trecho fino, os elétrons andam mais rápido, como a água num estreitamento.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$30$ C passam em $10$ s. Corrente?`, r`$q/t$.`, [r`$i=\frac{30}{10}$.`, r`$3$.`], r`$3$ A`, {
        takeaway: r`$i=q/t$.`,
      }),
      exm(r`$2$ A durante $1$ min. Carga?`, r`$it$.`, [r`$1$ min $=60$ s.`, r`$q=2\cdot60=120$.`], r`$120$ C`, {
        pitfalls: [r`Usar $t=1$ sem converter minutos em segundos.`],
        takeaway: r`Tempo sempre em segundos.`,
      }),
      exm(r`Quantos elétrons por segundo em $1$ A?`, r`$i/e$.`, [r`$1$ C por segundo, dividido pela carga de cada elétron.`, r`$\frac{1}{1{,}6\times10^{-19}}=6{,}25\times10^{18}$.`], r`$6{,}25\times10^{18}$`, {
        takeaway: r`Elétrons por segundo $=i/e$.`,
      }),
      exm(r`O sentido convencional é o do movimento de quê?`, r`Cargas positivas.`, [r`Foi definido antes de se saber que, nos metais, quem anda são os elétrons.`, r`Positivas.`], r`Cargas positivas`, {
        takeaway: r`Corrente convencional: sentido oposto ao dos elétrons.`,
      }),
      exm(r`$5$ A num fio de $2$ mm². Densidade de corrente?`, r`$i/A$.`, [r`$2$ mm² $=2\times10^{-6}$ m².`, r`$\frac{5}{2\times10^{-6}}$.`], r`$2{,}5\times10^6$ A/m²`, {
        takeaway: r`$1$ mm² $=10^{-6}$ m².`,
      }),
    ],
    [
      exm(r`$q(t)=4t^2$ C. Corrente em $t=3$ s.`, r`Derive.`, [r`$i=\frac{dq}{dt}=8t$.`, r`Em $t=3$: $8\cdot3$.`], r`$24$ A`, {
        takeaway: r`$q(t)$ dada ⟹ derive para achar $i$.`,
      }),
      exm(r`Bateria de $50$ Ah: por quanto tempo fornece $5$ A?`, r`Ah/A.`, [r`Ah é carga: $t=\frac{q}{i}=\frac{50\text{ Ah}}{5\text{ A}}$.`, r`$10$ h.`], r`$10$ h`, {
        takeaway: r`Ampère-hora ÷ ampère = horas.`,
      }),
      exm(r`Feixe de prótons de $1$ mA. Quantos prótons por segundo?`, r`$i/e$.`, [r`$\frac{10^{-3}}{1{,}6\times10^{-19}}$.`], r`$6{,}25\times10^{15}$`, {
        takeaway: r`Partículas por segundo $=i/q$.`,
      }),
      exm(r`Mesma corrente num fio que afina pela metade do diâmetro. O que muda na velocidade de deriva?`, r`$A\propto d^2$.`, [r`$v_d=\frac{i}{nqA}$: com $i$ igual, $v_d\propto\frac1A$.`, r`Área cai a $\frac14$.`], r`Quadruplica`, {
        pitfalls: [r`Achar que dobra: área depende do **quadrado** do diâmetro.`],
        takeaway: r`Fio mais fino, mesma corrente ⟹ elétrons mais rápidos.`,
      }),
      exm(r`Quanto tempo um elétron leva para percorrer $1$ m de fio com $v_d=10^{-4}$ m/s?`, r`$L/v_d$.`, [r`$t=\frac{1}{10^{-4}}$.`, r`$10^4$ s.`], r`$\approx2{,}8$ h`, {
        takeaway: r`Elétron individual é lento; o sinal é que é rápido.`,
      }),
    ],
    [
      exm(r`$i(t)=2e^{-t}$ A. Carga total que passa de $0$ a $\infty$.`, r`Integre.`, [r`Carga é a área sob $i(t)$.`, r`$\int_0^\infty2e^{-t}dt$.`, r`$=2\left[-e^{-t}\right]_0^\infty=2$.`], r`$2$ C`, {
        takeaway: r`Corrente variável: $q=\int i\,dt$.`,
      }),
      exm(r`Densidade de corrente $J=J_0\frac rR$ num fio de raio $R$. Corrente total?`, r`$\int J\,2\pi r\,dr$.`, [r`Anel fino de raio $r$: área $2\pi r\,dr$, onde $J$ é constante.`, r`$\frac{2\pi J_0}{R}\cdot\frac{R^3}{3}$.`], r`$i=\frac23\pi J_0R^2$`, {
        takeaway: r`$J$ variável: $i=\int J\,dA$, em anéis.`,
      }),
      exm(r`Anel com carga $Q$ girando a $\omega$. Corrente equivalente?`, r`Carga passa uma vez por volta.`, [r`Olhando um ponto fixo, toda a carga $Q$ passa por ele uma vez a cada período $T=\frac{2\pi}{\omega}$.`, r`$i=\frac{Q}{T}=\frac{Q\omega}{2\pi}$.`], r`$Q\omega/(2\pi)$`, {
        takeaway: r`Carga girando é corrente: $i=Q/T$.`,
      }),
      exm(r`Elétron no átomo de Bohr ($v=2{,}2\times10^6$ m/s, $r=5{,}3\times10^{-11}$ m). Corrente equivalente?`, r`$\frac{ev}{2\pi r}$.`, [r`Período: $T=\frac{2\pi r}{v}$, então $i=\frac{e}{T}=\frac{ev}{2\pi r}$.`, r`$\frac{1{,}6\times10^{-19}\cdot2{,}2\times10^6}{3{,}33\times10^{-10}}$.`], r`$\approx1{,}06$ mA`, {
        takeaway: r`Órbita = espira de corrente: é a origem do magnetismo atômico.`,
      }),
      exm(r`Por que a luz acende quase na hora, se os elétrons andam tão devagar?`, r`O campo se propaga.`, [r`O campo elétrico se estabelece em todo o fio quase à velocidade da luz; todos os elétrons começam a derivar ao mesmo tempo.`], r`O campo se propaga rápido e move os elétrons do fio todo`, {
        takeaway: r`Rápido é o sinal (campo), não os elétrons.`,
      }),
    ],
    [
      exm(r`Mostre que, em regime estacionário, a corrente é a mesma em todas as seções de um fio de espessura variável.`, r`Conservação da carga.`, [r`Se entrasse mais carga do que sai num trecho, a carga ali cresceria; em regime estacionário isso não acontece.`], r`Pela conservação da carga (equação da continuidade)`, {
        takeaway: r`Num fio sem ramificações, a corrente é a mesma em todo lugar.`,
      }),
      exm(r`Equação da continuidade: $\nabla\cdot\vec J=-\frac{\partial\rho}{\partial t}$. O que significa?`, r`Balanço de carga.`, [r`O fluxo líquido de corrente saindo de um ponto é a taxa com que a carga ali diminui.`], r`A carga se conserva localmente`, {
        takeaway: r`Carga não some nem aparece: só flui.`,
      }),
      exm(r`Tempo médio entre colisões no cobre ($\sigma=6\times10^7$ S/m, $n=8{,}5\times10^{28}$): $\tau=\frac{m\sigma}{ne^2}$.`, r`Substitua.`, [r`$\frac{9{,}11\times10^{-31}\cdot6\times10^7}{8{,}5\times10^{28}\cdot2{,}56\times10^{-38}}$.`], r`$\approx2{,}5\times10^{-14}$ s`, {
        takeaway: r`Os elétrons colidem trilhões de vezes por segundo: por isso a deriva é lenta.`,
      }),
      exm(r`Num feixe de elétrons de $10$ kV e $1$ mA, quantos elétrons há por metro de feixe?`, r`$n_L=\frac{i}{ev}$.`, [r`Velocidade: energia $eV$ vira cinética.`, r`$v=\sqrt{2eV/m}=5{,}9\times10^7$ m/s.`, r`$\frac{10^{-3}}{1{,}6\times10^{-19}\cdot5{,}9\times10^7}$.`], r`$\approx1{,}06\times10^8$ por metro`, {
        takeaway: r`Feixe: $i=n_Lev$ (partículas por metro × carga × velocidade).`,
      }),
      exm(r`Corrente num semicondutor com elétrons e lacunas: como se somam as contribuições?`, r`Cargas opostas, sentidos opostos.`, [r`Elétrons para um lado e lacunas para o outro produzem corrente no mesmo sentido: $J=e(n v_n+p v_p)$.`], r`Somam-se: $J=e(nv_n+pv_p)$`, {
        takeaway: r`Carga negativa indo para a esquerda = corrente para a direita.`,
      }),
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
      title: "Resistência e resistividade",
      blocks: [
        {
          type: "text",
          text: r`A tensão é o "empurrão" e a resistência é a "dificuldade" de passar. Para o mesmo empurrão, mais resistência dá menos corrente. A **resistência** $R$ é do objeto (depende do tamanho e da forma); a **resistividade** $\rho$ é do **material** (cobre conduz bem, borracha não).`,
        },
        {
          type: "formula",
          title: "Lei de Ohm e resistividade",
          text: r`$$V=Ri,\qquad R=\rho\frac LA,\qquad \vec J=\sigma\vec E,\qquad \rho(T)=\rho_0[1+\alpha(T-T_0)]$$ Cobre: $\rho\approx1{,}7\times10^{-8}$ Ω·m. Componentes ôhmicos têm $R$ constante.`,
        },
        {
          type: "list",
          items: [
            r`Fio mais **comprido** ⟹ mais resistência ($R\propto L$): caminho maior.`,
            r`Fio mais **grosso** ⟹ menos resistência ($R\propto1/A$): mais "pistas" para a corrente.`,
            r`Área de fio circular: $A=\frac{\pi d^2}{4}$. Diâmetro dobra ⟹ área $\times4$ ⟹ $R\div4$.`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** $V=Ri$ não é uma "lei" universal. É a **definição** de $R$; ser "ôhmico" quer dizer que essa razão é **constante**. Lâmpadas, diodos e LEDs não são ôhmicos. E esticar um fio mexe em $L$ **e** em $A$ ao mesmo tempo (o volume fica constante).`,
        },
      ],
    },
    {
      id: "associacoes",
      title: "Série e paralelo",
      blocks: [
        {
          type: "formula",
          title: "Associações",
          text: r`$$\text{série: }R_{eq}=R_1+R_2,\qquad \text{paralelo: }\frac1{R_{eq}}=\frac1{R_1}+\frac1{R_2}$$ Em série, mesma corrente; em paralelo, mesma tensão. O paralelo é sempre menor que o menor resistor.`,
        },
        {
          type: "list",
          items: [
            r`**Como reconhecer:** em série, a corrente **não tem escolha**: passa por um e depois pelo outro. Em paralelo, os dois estão ligados entre os **mesmos dois pontos**.`,
            r`Dois em paralelo: $R_{eq}=\frac{R_1R_2}{R_1+R_2}$. $n$ iguais em paralelo: $R/n$.`,
            r`**Divisor de tensão** (série): $V_i=V\frac{R_i}{R_{\text{total}}}$. O resistor maior fica com a maior tensão.`,
          ],
        },
        {
          type: "warning",
          text: r`Em circuitos complicados, **redesenhe**: marque os nós (pontos ligados por fio sem resistor são o mesmo nó) e resolva de dentro para fora, trocando cada bloco série ou paralelo pelo equivalente. Em simetrias, pontos com o mesmo potencial podem ser juntados.`,
        },
        {
          type: "example",
          statement: r`Resistores de $6$ Ω e $3$ Ω em paralelo, em série com $2$ Ω, numa fonte de $12$ V. Corrente total?`,
          steps: [r`Paralelo: $2$ Ω; total $4$ Ω.`, r`$i=12/4$.`],
          answer: r`$3$ A`,
        },
      ],
    },
    {
      id: "temperatura",
      title: "Resistência e temperatura",
      blocks: [
        {
          type: "text",
          text: r`Nos metais, esquentar faz a rede de átomos vibrar mais, e os elétrons colidem mais: a resistividade **sobe** ($\alpha>0$). Em semicondutores e no carbono acontece o contrário: o calor libera mais portadores e $\rho$ **cai** ($\alpha<0$).`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$12$ V num resistor de $4$ Ω. Corrente?`, r`$V/R$.`, [r`$i=\frac{12}{4}$.`, r`$3$.`], r`$3$ A`, {
        takeaway: r`$i=V/R$.`,
      }),
      exm(r`$10$ Ω e $20$ Ω em série.`, r`Some.`, [r`Série soma direto: $10+20$.`, r`$30$.`], r`$30$ Ω`, {
        takeaway: r`Resistor em série: soma.`,
      }),
      exm(r`$10$ Ω e $10$ Ω em paralelo.`, r`Iguais: metade.`, [r`$\frac{10\cdot10}{10+10}$.`, r`$5$.`], r`$5$ Ω`, {
        takeaway: r`$n$ resistores iguais em paralelo: $R/n$.`,
      }),
      exm(r`Fio com comprimento dobrado: resistência?`, r`$R\propto L$.`, [r`$R=\rho\frac LA$ com $L\to2L$.`, r`Dobra.`], r`Dobra`, {
        takeaway: r`$R\propto L$.`,
      }),
      exm(r`Fio com diâmetro dobrado: resistência?`, r`$R\propto1/d^2$.`, [r`Área $\propto d^2$: dobrar $d$ quadruplica $A$.`, r`$\frac14$.`], r`Cai para $1/4$`, {
        pitfalls: [r`Dizer que cai à metade: a área vai com o quadrado do diâmetro.`],
        takeaway: r`$R\propto1/d^2$.`,
      }),
    ],
    [
      exm(r`Fio de cobre de $100$ m e $1$ mm².`, r`$\rho L/A$.`, [r`$A=10^{-6}$ m².`, r`$\frac{1{,}7\times10^{-8}\cdot100}{10^{-6}}$.`], r`$1{,}7$ Ω`, {
        takeaway: r`Converta mm² para m² antes de usar $\rho L/A$.`,
      }),
      exm(r`$3$, $6$ e $2$ Ω em paralelo.`, r`$\frac13+\frac16+\frac12=1$.`, [r`Com denominador $6$: $\frac{2+1+3}{6}=1$.`, r`$R_{eq}=1$.`], r`$1$ Ω`, {
        pitfalls: [r`Parar em $\frac{1}{R_{eq}}=1$ e esquecer de inverter (aqui coincide, mas não em geral).`],
        takeaway: r`Paralelo: some os inversos e **inverta** no final.`,
      }),
      exm(r`Filamento de tungstênio de $20$ Ω a $20$ °C ($\alpha=4{,}5\times10^{-3}$/°C). Resistência a $2020$ °C (aproximação linear)?`, r`$R_0(1+\alpha\Delta T)$.`, [r`$\Delta T=2000$ °C; $\alpha\Delta T=9$.`, r`$20(1+9)$.`], r`$\approx200$ Ω`, {
        takeaway: r`Lâmpada fria tem resistência muito menor: por isso queima ao ligar.`,
      }),
      exm(r`Campo elétrico num fio de cobre com $J=10^6$ A/m².`, r`$E=\rho J$.`, [r`$J=\sigma E\Rightarrow E=\rho J=1{,}7\times10^{-8}\cdot10^6$.`, r`$1{,}7\times10^{-2}$.`], r`$0{,}017$ V/m`, {
        takeaway: r`Dentro de fio com corrente, $E\neq0$ (não é equilíbrio eletrostático).`,
      }),
      exm(r`Divisor de tensão: $1$ kΩ e $2$ kΩ em série com $9$ V. Tensão no de $2$ kΩ?`, r`Proporção.`, [r`Mesma corrente; tensão proporcional a $R$. O de $2$ kΩ tem $\frac23$ do total.`, r`$9\cdot\frac23$.`], r`$6$ V`, {
        takeaway: r`Série: $V_i=V\cdot R_i/R_{\text{total}}$.`,
      }),
    ],
    [
      exm(r`Doze resistores de $R$ nas arestas de um cubo. Resistência entre vértices opostos.`, r`Simetria: $3$, $6$, $3$ caminhos.`, [r`Saindo do vértice, a corrente se divide igualmente em $3$ arestas; depois em $6$; depois converge por $3$.`, r`Vértices simétricos têm o mesmo potencial e podem ser juntados: três blocos em série.`, r`$\frac R3+\frac R6+\frac R3$.`], r`$\frac56R$`, {
        takeaway: r`Pontos de mesmo potencial podem ser ligados sem mudar nada.`,
      }),
      exm(r`Escada infinita de resistores $R$ (série) e $R$ (paralelo). Resistência de entrada?`, r`$R_{eq}=R+\frac{RR_{eq}}{R+R_{eq}}$.`, [r`Tirar um degrau de uma escada infinita deixa outra escada infinita igual: o resto vale $R_{eq}$.`, r`$R_{eq}^2-RR_{eq}-R^2=0$.`], r`$R_{eq}=\frac{1+\sqrt5}{2}R\approx1{,}62R$`, {
        takeaway: r`Estruturas infinitas: o resto é igual ao todo.`,
      }),
      exm(r`Fio de $10$ Ω é esticado até o dobro do comprimento (volume constante). Nova resistência?`, r`$L$ dobra, $A$ cai à metade.`, [r`Volume $LA$ constante: se $L$ dobra, $A$ cai à metade.`, r`$R=\rho\frac LA$: dobra pelo $L$ e dobra pelo $A$: $\times4$.`], r`$40$ Ω`, {
        pitfalls: [r`Responder $20$ Ω esquecendo que o fio também afina.`],
        takeaway: r`Esticar $n$ vezes ⟹ $R\times n^2$.`,
      }),
      exm(r`Resistência entre as faces de um tronco de cone de raios $a$ e $b$ e comprimento $L$.`, r`Some discos: $\int\frac{\rho\,dx}{\pi r(x)^2}$.`, [r`Fatias finas em série, cada uma com $dR=\frac{\rho\,dx}{\pi r^2}$.`, r`$r$ linear em $x$: a integral dá $\frac{\rho L}{\pi ab}$.`], r`$R=\frac{\rho L}{\pi ab}$`, {
        takeaway: r`Seção variável: fatias em série, $R=\int\rho\,dx/A(x)$.`,
      }),
      exm(r`Casca cilíndrica (raios $a$ e $b$, comprimento $L$) conduzindo radialmente. Resistência?`, r`$dR=\frac{\rho\,dr}{2\pi rL}$.`, [r`Cascas finas em série: comprimento $dr$, área $2\pi rL$.`, r`$\int_a^b$.`], r`$R=\frac{\rho}{2\pi L}\ln\frac ba$`, {
        takeaway: r`Escolha fatias perpendiculares à corrente.`,
      }),
    ],
    [
      exm(r`Ponte de Wheatstone equilibrada com $R_1=100$, $R_2=200$, $R_3=150$ Ω. Valor de $R_x$?`, r`$\frac{R_1}{R_2}=\frac{R_3}{R_x}$.`, [r`Ponte equilibrada: corrente zero no galvanômetro, as razões são iguais.`, r`$R_x=150\cdot2$.`], r`$300$ Ω`, {
        takeaway: r`Ponte equilibrada: produtos cruzados iguais.`,
      }),
      exm(r`Por que o paralelo é sempre menor que o menor resistor?`, r`Caminhos a mais.`, [r`Cada caminho extra deixa passar mais corrente com a mesma tensão.`, r`Mais corrente com a mesma tensão = resistência menor.`], r`Cada ramo novo só acrescenta caminhos para a corrente`, {
        takeaway: r`Teste rápido: paralelo < menor; série > maior.`,
      }),
      exm(r`Resistor de carbono ($\alpha<0$): esquenta e a corrente aumenta ou diminui (mesma tensão)?`, r`$\alpha<0$: $R$ cai.`, [r`Esquentando, $R$ diminui; com $V$ fixo, $i=V/R$ cresce.`, r`Corrente aumenta.`], r`Aumenta`, {
        takeaway: r`$\alpha<0$: esquenta ⟹ conduz melhor.`,
      }),
      exm(r`Combine um fio de cobre e um de carbono em série para ter resistência que não varia com a temperatura. Razão das resistências?`, r`$R_1\alpha_1+R_2\alpha_2=0$.`, [r`Em série, as variações somam: $\Delta R=(R_1\alpha_1+R_2\alpha_2)\Delta T$, que deve ser zero.`, r`$\alpha_{Cu}=3{,}9\times10^{-3}$, $\alpha_C=-5\times10^{-4}$.`, r`$\frac{R_C}{R_{Cu}}=\frac{3{,}9\times10^{-3}}{5\times10^{-4}}$.`], r`$R_C/R_{Cu}\approx7{,}8$`, {
        takeaway: r`Coeficientes de sinais opostos se compensam.`,
      }),
      exm(r`Modelo de Drude: por que a resistividade dos metais cresce com a temperatura?`, r`Colisões com a rede.`, [r`Mais vibração da rede, mais colisões, menor tempo entre elas: $\rho=\frac{m}{ne^2\tau}$ cresce.`], r`Mais colisões com a rede vibrando (menor $\tau$)`, {
        takeaway: r`Metal: $\tau$ cai com $T$, $\rho$ sobe.`,
      }),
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
      title: "Potência e efeito Joule",
      blocks: [
        {
          type: "formula",
          title: "Potência",
          text: r`$$P=Vi=Ri^2=\frac{V^2}{R}$$ Energia consumida: $E=Pt$ (em kWh na conta de luz).`,
        },
        {
          type: "text",
          text: r`As três formas são a mesma coisa, trocando $V=Ri$. **Escolha a que usa o que é fixo:** em série (mesma corrente) use $Ri^2$; em paralelo, ou ligado direto na tomada (mesma tensão), use $V^2/R$.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "mais resistência, mais potência ou menos?" Depende! Com **tensão fixa** (tomada), $P=V^2/R$: resistência **menor** esquenta mais (chuveiro no "inverno" tem $R$ menor). Com **corrente fixa** (série), $P=Ri^2$: resistência **maior** esquenta mais. E kWh é **energia**, não potência: $1$ kWh $=3{,}6\times10^6$ J.`,
        },
      ],
    },
    {
      id: "fem",
      title: "Fem e resistência interna",
      blocks: [
        {
          type: "text",
          text: r`A **fem** $\varepsilon$ é a tensão que a bateria "gostaria" de dar. Mas toda bateria real tem uma resistência interna $r$, e quando passa corrente parte da tensão fica lá dentro. Por isso a tensão nos terminais cai quando você puxa muita corrente (o farol do carro enfraquece na partida).`,
        },
        {
          type: "formula",
          title: "Fonte real",
          text: r`$$V=\varepsilon-ri,\qquad i=\frac{\varepsilon}{R+r}$$ A potência na carga é máxima quando $R=r$.`,
        },
        {
          type: "list",
          items: [
            r`Circuito aberto ($i=0$): $V=\varepsilon$. Um voltímetro ideal mede a fem.`,
            r`Curto-circuito ($R=0$): $i=\varepsilon/r$, a corrente máxima.`,
            r`Máxima potência na carga ($R=r$) tem rendimento de só $50\%$: metade esquenta a bateria.`,
          ],
        },
      ],
    },
    {
      id: "kirchhoff",
      title: "Leis de Kirchhoff",
      blocks: [
        {
          type: "list",
          items: [
            r`**Lei dos nós:** a soma das correntes que entram num nó é igual à das que saem.`,
            r`**Lei das malhas:** a soma das tensões numa malha fechada é zero.`,
          ],
        },
        {
          type: "text",
          text: r`**Roteiro:** (1) dê um nome e um sentido **chutado** para a corrente de cada ramo; (2) escreva a lei dos nós; (3) percorra cada malha somando: atravessando um resistor **a favor** da corrente, $-Ri$; atravessando uma bateria do $-$ para o $+$, $+\varepsilon$; (4) resolva o sistema. Corrente negativa só quer dizer que o chute do sentido estava errado.`,
        },
        {
          type: "text",
          text: r`**Atalho do potencial do nó:** quando vários ramos ligam os mesmos dois nós, chame de $V$ o potencial de um nó (o outro é $0$). Cada ramo com bateria $\varepsilon$ e resistor $R$ leva corrente $\frac{\varepsilon-V}{R}$. Some e iguale a zero (ou à corrente que sai): uma equação, uma incógnita.`,
        },
        {
          type: "example",
          statement: r`Bateria de $12$ V e $r=0{,}5$ Ω ligada a $5{,}5$ Ω. Corrente, tensão nos terminais e potência na carga.`,
          steps: [r`$i=\frac{12}{6}=2$ A.`, r`$V=12-1=11$ V; $P=11\cdot2$.`],
          answer: r`$2$ A, $11$ V e $22$ W`,
        },
      ],
    },
    {
      id: "rc",
      title: "Circuito RC",
      blocks: [
        {
          type: "formula",
          title: "Circuito RC",
          text: r`$$\text{carga: }q=C\varepsilon(1-e^{-t/RC}),\qquad \text{descarga: }q=Q_0e^{-t/RC},\qquad \tau=RC$$`,
        },
        {
          type: "text",
          text: r`Intuição: o capacitor descarregado no início age como **fio** (deixa passar toda a corrente $\varepsilon/R$); totalmente carregado, age como **circuito aberto** (corrente zero). Entre os dois, tudo decai com $e^{-t/\tau}$. Depois de $1\tau$ a carga chega a $63\%$ do final; depois de $5\tau$, praticamente $100\%$.`,
        },
        {
          type: "warning",
          text: r`$\tau=RC$ tem unidade de **segundos** (Ω·F = s). A corrente tanto na carga quanto na descarga é $i=\frac{\varepsilon}{R}e^{-t/RC}$ (em módulo): sempre começa máxima e cai.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Lâmpada de $60$ W em $120$ V. Corrente?`, r`$P/V$.`, [r`$P=Vi\Rightarrow i=\frac{60}{120}$.`, r`$0{,}5$.`], r`$0{,}5$ A`, {
        takeaway: r`$i=P/V$.`,
      }),
      exm(r`Resistência dessa lâmpada.`, r`$V^2/P$.`, [r`$P=\frac{V^2}{R}\Rightarrow R=\frac{V^2}{P}$.`, r`$\frac{14\,400}{60}$.`], r`$240$ Ω`, {
        takeaway: r`Dados nominais ($P$ e $V$) dão $R=V^2/P$.`,
      }),
      exm(r`Chuveiro de $5500$ W por $15$ min. Energia em kWh?`, r`$Pt$.`, [r`$5500$ W $=5{,}5$ kW; $15$ min $=0{,}25$ h.`, r`$5{,}5\cdot0{,}25$.`], r`$1{,}375$ kWh`, {
        takeaway: r`kWh: potência em kW vezes tempo em **horas**.`,
      }),
      exm(r`Pilha de $1{,}5$ V com $r=0{,}5$ Ω em curto. Corrente?`, r`$\varepsilon/r$.`, [r`Curto: $R=0$, só sobra a resistência interna.`, r`$i=\frac{1{,}5}{0{,}5}=3$.`], r`$3$ A`, {
        takeaway: r`Corrente de curto $=\varepsilon/r$.`,
      }),
      exm(r`Constante de tempo de $10$ kΩ e $100\,\mu$F.`, r`$RC$.`, [r`$\tau=10^4\cdot10^{-4}$.`, r`$1$.`], r`$1$ s`, {
        takeaway: r`kΩ × $\mu$F = ms; aqui $10\cdot100=1000$ ms.`,
      }),
    ],
    [
      exm(r`Duas lâmpadas de $60$ W/$120$ V em série em $120$ V. Potência de cada?`, r`Corrente cai à metade.`, [r`Cada lâmpada tem $240$ Ω; em série, $480$ Ω: a corrente cai à metade.`, r`$P=Ri^2$ com $i/2$: $\frac14$.`], r`$15$ W cada`, {
        pitfalls: [r`Dizer $30$ W cada (metade): a potência vai com o **quadrado** da corrente.`],
        takeaway: r`A resistência é o que não muda; recalcule a corrente.`,
      }),
      exm(r`Fonte de $9$ V entrega $1$ A e a tensão nos terminais é $8{,}5$ V. Resistência interna?`, r`$\varepsilon-V=ri$.`, [r`A queda dentro da fonte é $9-8{,}5=0{,}5$ V com $1$ A.`, r`$r=0{,}5$.`], r`$0{,}5$ Ω`, {
        takeaway: r`A tensão "perdida" ($\varepsilon-V$) fica na resistência interna.`,
      }),
      exm(r`Capacitor carregando: fração da carga final após $2\tau$.`, r`$1-e^{-2}$.`, [r`$\frac{q}{C\varepsilon}=1-e^{-t/\tau}$ com $t=2\tau$.`, r`$1-0{,}135$.`], r`$\approx86{,}5\%$`, {
        takeaway: r`$1\tau$: $63\%$; $2\tau$: $86\%$; $5\tau$: $\approx99\%$.`,
      }),
      exm(r`Tempo para um capacitor descarregar até metade da carga.`, r`$e^{-t/\tau}=\frac12$.`, [r`Tirando o logaritmo: $\frac{t}{\tau}=\ln2$.`, r`$t=\tau\ln2$.`], r`$\approx0{,}69\tau$`, {
        takeaway: r`Meia-vida de um RC: $\tau\ln2$.`,
      }),
      exm(r`Malha com $12$ V, $6$ V (opostas) e $3$ Ω. Corrente?`, r`Some as fem com sinal.`, [r`Baterias opostas: a de $12$ V vence, a fem líquida é $12-6=6$ V.`, r`$\frac{12-6}{3}$.`], r`$2$ A`, {
        takeaway: r`Fem em oposição se subtraem.`,
      }),
    ],
    [
      exm(r`Duas baterias ($10$ V com $1$ Ω e $6$ V com $1$ Ω) em paralelo alimentando $4$ Ω. Corrente no resistor?`, r`Nó de cima com potencial $V$: $\frac{10-V}1+\frac{6-V}1=\frac V4$.`, [r`Corrente que chega ao nó pelas baterias = corrente que desce pelo resistor.`, r`$16=2{,}25V$: $V=7{,}11$.`, r`$i=\frac{V}{4}$.`], r`$\approx1{,}78$ A`, {
        understand: r`A bateria de $6$ V tem fem menor que $V$: ela está sendo **carregada** (corrente negativa no ramo dela).`,
        takeaway: r`Ramos em paralelo: use o potencial do nó.`,
      }),
      exm(r`Potência máxima que uma bateria de $12$ V e $0{,}2$ Ω entrega a uma carga.`, r`$R=r$: $\frac{\varepsilon^2}{4r}$.`, [r`Com $R=r$: $i=\frac{\varepsilon}{2r}$ e $P=ri^2=\frac{\varepsilon^2}{4r}$.`, r`$\frac{144}{0{,}8}$.`], r`$180$ W`, {
        takeaway: r`$P_{\max}=\varepsilon^2/4r$.`,
      }),
      exm(r`Energia dissipada no resistor enquanto um capacitor $C$ carrega até $\varepsilon$.`, r`Bateria fornece $Q\varepsilon=C\varepsilon^2$.`, [r`A bateria empurra toda a carga $Q=C\varepsilon$ pela fem $\varepsilon$: fornece $C\varepsilon^2$.`, r`Capacitor guarda $\frac12C\varepsilon^2$.`, r`O resto vira calor no resistor.`], r`$\frac12C\varepsilon^2$ (metade, qualquer que seja $R$)`, {
        takeaway: r`Carregar um capacitor por resistor desperdiça sempre metade.`,
      }),
      exm(r`Corrente de carga de um RC com $\varepsilon=10$ V, $R=1$ kΩ, $C=1\,\mu$F, em $t=1$ ms.`, r`$i=\frac{\varepsilon}{R}e^{-t/RC}$.`, [r`$\tau=RC=1$ ms, então $t=\tau$. Corrente inicial: $\frac{10}{1000}=10$ mA.`, r`$10^{-2}e^{-1}$.`], r`$\approx3{,}7$ mA`, {
        takeaway: r`A corrente de carga **cai** com o tempo.`,
      }),
      exm(r`Fio de $1$ Ω leva $10$ A para uma casa. Se a mesma potência fosse levada com o dobro da tensão, a perda no fio...`, r`$i$ cai à metade; perda $Ri^2$.`, [r`Mesma potência $P=Vi$: dobrar $V$ divide $i$ por $2$.`, r`Perda $Ri^2$: $\frac14$.`], r`Cai para $1/4$ (por isso se transmite em alta tensão)`, {
        takeaway: r`Perda na linha $\propto i^2$: alta tensão, baixa corrente.`,
      }),
    ],
    [
      exm(r`Circuito: $\varepsilon_1=12$ V no ramo 1 com $2$ Ω, $\varepsilon_2=6$ V no ramo 2 com $2$ Ω, ramo central só com $4$ Ω, todos entre os mesmos nós. Corrente no ramo central?`, r`Potencial do nó: $\frac{12-V}{2}+\frac{6-V}{2}=\frac V4$.`, [r`Três ramos entre os mesmos dois nós: uma incógnita $V$.`, r`$18-2V=\frac V2$: $V=7{,}2$.`, r`$i=\frac{7{,}2}{4}$.`], r`$1{,}8$ A`, {
        takeaway: r`Potencial do nó resolve em uma equação o que Kirchhoff faria em três.`,
      }),
      exm(r`Mostre que a potência na carga é máxima para $R=r$.`, r`$P=\frac{\varepsilon^2R}{(R+r)^2}$.`, [r`$P=Ri^2$ com $i=\frac{\varepsilon}{R+r}$.`, r`$\frac{dP}{dR}=0$: $(R+r)-2R=0$.`], r`$R=r$, com rendimento de $50\%$`, {
        takeaway: r`Casamento de impedâncias: carga igual à resistência interna.`,
      }),
      exm(r`Galvanômetro de $50$ Ω e fundo de escala $1$ mA. Que resistor em paralelo o transforma em amperímetro de $1$ A?`, r`Shunt leva $0{,}999$ A.`, [r`Em paralelo, mesma tensão: $50\cdot10^{-3}=R_s\cdot0{,}999$.`, r`$R_s=\frac{50\cdot10^{-3}}{0{,}999}$.`], r`$\approx0{,}05$ Ω`, {
        takeaway: r`Amperímetro: shunt pequeno em paralelo (resistência total baixa).`,
      }),
      exm(r`Mesmo galvanômetro como voltímetro de $10$ V: resistor em série?`, r`$R_{total}=\frac{10}{10^{-3}}$.`, [r`Com $10$ V, a corrente tem que ser $1$ mA: $R_{total}=10\,000$ Ω.`, r`$10\,000-50$.`], r`$9950$ Ω`, {
        takeaway: r`Voltímetro: resistência grande em série (para não desviar corrente).`,
      }),
      exm(r`Capacitor de $C$ carregado a $V_0$ se descarrega em $R$. Energia total dissipada (integre $Ri^2$).`, r`$i=\frac{V_0}Re^{-t/RC}$.`, [r`$\int_0^\infty\frac{V_0^2}{R}e^{-2t/RC}dt=\frac{V_0^2}{R}\frac{RC}{2}$.`], r`$\frac12CV_0^2$, toda a energia inicial`, {
        takeaway: r`Conservação de energia: tudo que estava no capacitor vira calor.`,
      }),
    ],
  ],
  moreTopics: [],
};
