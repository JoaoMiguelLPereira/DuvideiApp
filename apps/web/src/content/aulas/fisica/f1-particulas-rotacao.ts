import { exm, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const f1MomentoImpulso: Lesson = {
  slug: "momento-linear-e-impulso",
  title: "Momento Linear e Impulso",
  summary: "Quantidade de movimento, impulso, teorema do impulso e força média em colisões.",
  goals: [
    "Calcular momento linear e impulso",
    "Aplicar o teorema do impulso",
    "Achar a força média a partir do gráfico F×t",
  ],
  sections: [
    {
      id: "momento",
      title: "Momento linear: a \"quantidade de movimento\"",
      blocks: [
        {
          type: "text",
          text: r`O que é mais difícil de parar: uma bola de tênis a $100$ km/h ou um caminhão a $10$ km/h? O caminhão, apesar de mais lento. A grandeza que mede essa "dificuldade de parar" combina massa e velocidade: é o **momento linear** (ou quantidade de movimento).`,
        },
        {
          type: "formula",
          title: "Momento linear",
          text: r`$$\vec p=m\vec v$$ É um **vetor**, na direção da velocidade. Unidade: kg·m/s.`,
        },
        {
          type: "warning",
          text: r`**Momento é vetor; energia cinética não.** Duas bolas iguais vindo uma contra a outra com a mesma rapidez têm momento total **zero**, mas energia cinética total bem positiva. Sempre escolha um sentido positivo e use sinais.`,
        },
      ],
    },
    {
      id: "impulso",
      title: "Impulso: a força agindo durante um tempo",
      blocks: [
        {
          type: "formula",
          title: "Impulso e teorema do impulso",
          text: r`$$\vec J=\int\vec F\,dt=\vec F_m\Delta t,\qquad \vec J=\Delta\vec p$$ A 2ª lei na forma mais geral é $\vec F=\frac{d\vec p}{dt}$.`,
        },
        {
          type: "text",
          text: r`O teorema diz: para mudar o momento de um corpo, você precisa de **força vezes tempo**. Uma força pequena por muito tempo ou uma força enorme por um instante podem dar o mesmo impulso. No gráfico $F\times t$, o impulso é a **área** sob a curva.`,
        },
        {
          type: "text",
          text: r`**Por que airbag, capacete e dobrar os joelhos funcionam:** para parar você, a variação de momento $\Delta p$ é a mesma de qualquer jeito. Aumentando o **tempo** de parada, a força média $F_m=\frac{\Delta p}{\Delta t}$ fica menor. Bater num painel duro para em milésimos de segundo; no airbag, em décimos.`,
        },
        {
          type: "warning",
          text: r`**Quique:** se a bola volta, o momento não vai só a zero: inverte. Com o sentido de volta positivo, $\Delta p=m v_f-m(-v_i)=m(v_f+v_i)$. Esquecer esse sinal é o erro mais comum do capítulo.`,
        },
        {
          type: "example",
          statement: r`Bola de $0{,}4$ kg chega a $10$ m/s numa parede e volta a $8$ m/s. Contato de $0{,}02$ s. Impulso e força média?`,
          steps: [
            r`**Sentido positivo:** o de volta. Então $v_i=-10$ m/s e $v_f=+8$ m/s.`,
            r`$\Delta p=0{,}4\,(8-(-10))=0{,}4\cdot18=7{,}2$ kg·m/s.`,
            r`$F_m=\frac{\Delta p}{\Delta t}=\frac{7{,}2}{0{,}02}=360$ N, quase $100$ vezes o peso da bola.`,
          ],
          answer: r`$J=7{,}2$ N·s e $F_m=360$ N`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Momento de $3$ kg a $4$ m/s.`, r`$p=mv$.`, [r`$p=3\cdot4=12$ kg·m/s, no sentido da velocidade.`], r`$12$ kg·m/s`, {
        takeaway: r`$\vec p=m\vec v$.`,
      }),
      exm(r`Força de $50$ N por $0{,}2$ s. Impulso?`, r`$J=F\Delta t$.`, [r`$J=50\cdot0{,}2=10$ N·s.`], r`$10$ N·s`, {
        takeaway: r`Força constante: impulso $=F\Delta t$.`,
      }),
      exm(r`Impulso para levar $2$ kg do repouso a $5$ m/s.`, r`$J=\Delta p$.`, [r`$J=2\cdot5-0=10$ N·s.`], r`$10$ N·s`, {
        takeaway: r`Sem saber a força, o impulso vem de $\Delta p$.`,
      }),
      exm(r`Por que o airbag diminui a força sobre o passageiro?`, r`O $\Delta p$ para parar é o mesmo; o que muda?`, [r`O passageiro vai de $v$ a $0$ de qualquer jeito: $\Delta p$ fixo.`, r`O airbag aumenta o tempo de parada, e $F_m=\Delta p/\Delta t$ diminui.`], r`Aumenta o tempo de contato`, {
        pitfalls: [r`Dizer que o airbag "absorve o impulso": o impulso é o mesmo.`],
        takeaway: r`Mesmo $\Delta p$, mais tempo, menos força.`,
      }),
      exm(r`Unidade de impulso no SI.`, r`Força $\times$ tempo.`, [r`N·s $=$ (kg·m/s²)·s $=$ kg·m/s, a mesma do momento.`], r`N·s (kg·m/s)`, {
        takeaway: r`Impulso e momento têm a mesma unidade, como deveria ($J=\Delta p$).`,
      }),
    ],
    [
      exm(r`Bola de $0{,}15$ kg a $40$ m/s é rebatida de volta a $50$ m/s em $1$ ms. Força média?`, r`Ela inverte o sentido: $\Delta p=m(50+40)$.`, [r`Sentido de saída positivo: $\Delta p=0{,}15\,(50-(-40))=13{,}5$ kg·m/s.`, r`$F_m=\frac{13{,}5}{0{,}001}=13\,500$ N.`], r`$13{,}5$ kN`, {
        pitfalls: [r`Usar $50-40=10$ m/s: a velocidade mudou de sentido.`],
        takeaway: r`Rebatida: as velocidades se **somam** em $\Delta p$.`,
      }),
      exm(r`Gráfico $F\times t$: triângulo de pico $200$ N e base $0{,}1$ s. Impulso?`, r`Área do gráfico.`, [r`$J=\frac12\cdot0{,}1\cdot200=10$ N·s.`], r`$10$ N·s`, {
        takeaway: r`Impulso $=$ área sob $F(t)$.`,
      }),
      exm(r`Bola de $0{,}5$ kg cai de $5$ m e para no chão em $0{,}05$ s, sem quicar ($g=10$). Força média do chão?`, r`$v=\sqrt{2gh}=10$ m/s. Durante o choque, o peso também age.`, [r`Velocidade ao chegar: $10$ m/s. $\Delta p=0{,}5\cdot10=5$ kg·m/s (para cima).`, r`Forças no choque: chão $F$ para cima, peso $5$ N para baixo: $(F-5)\cdot0{,}05=5$.`, r`$F=100+5=105$ N.`], r`$105$ N`, {
        pitfalls: [r`Esquecer o peso: dá $100$ N. Ele importa quando o choque não é tão rápido.`],
        takeaway: r`O impulso é da **resultante**: some todas as forças durante o contato.`,
      }),
      exm(r`Carro de $1000$ kg a $20$ m/s bate e para em $0{,}1$ s. Força média?`, r`$F_m=\Delta p/\Delta t$.`, [r`$\Delta p=1000\cdot20=20\,000$ kg·m/s.`, r`$F_m=\frac{20\,000}{0{,}1}=2\times10^5$ N, uns $20$ pesos do carro.`], r`$2\times10^5$ N`, {
        takeaway: r`Choques curtos geram forças enormes.`,
      }),
      exm(r`$F=6t$ N de $0$ a $2$ s num corpo de $3$ kg parado. Velocidade final?`, r`Força variável: $J=\int F\,dt$.`, [r`$J=\int_0^26t\,dt=3t^2\big|_0^2=12$ N·s.`, r`$\Delta p=12\Rightarrow v=\frac{12}{3}=4$ m/s.`], r`$4$ m/s`, {
        takeaway: r`Força dependendo do tempo: integre para o impulso.`,
      }),
    ],
    [
      exm(r`Bola de $0{,}2$ kg bate a $10$ m/s a $60°$ da normal numa parede e sai com o mesmo ângulo e velocidade. Impulso?`, r`A componente paralela à parede não muda; a normal inverte.`, [r`Componente normal: $10\cos60°=5$ m/s, chega $-5$ e sai $+5$.`, r`$\Delta p=0{,}2\cdot(5-(-5))=2$ N·s, perpendicular à parede. A componente paralela não muda.`], r`$2$ N·s, perpendicular à parede`, {
        takeaway: r`Impulso é vetor: trate cada componente separadamente.`,
      }),
      exm(r`Mangueira lança $2$ kg/s de água a $10$ m/s contra uma parede (a água para). Força na parede?`, r`$F=\frac{\Delta p}{\Delta t}=\dot m\,v$.`, [r`A cada segundo, $2$ kg de água perdem $10$ m/s: $\frac{\Delta p}{\Delta t}=2\cdot10=20$ N.`], r`$20$ N`, {
        takeaway: r`Fluxo contínuo: força $=$ (massa por segundo) $\times$ (variação de velocidade).`,
      }),
      exm(r`Corpo de $2$ kg a $3\hat i$ m/s recebe impulso $4\hat j$ N·s. Nova velocidade?`, r`$\vec v=\vec v_0+\vec J/m$.`, [r`$\Delta\vec v=\frac{4\hat j}{2}=2\hat j$.`, r`$\vec v=3\hat i+2\hat j$ m/s, módulo $\sqrt{13}\approx3{,}6$ m/s.`], r`$3\hat i+2\hat j$ m/s ($\approx3{,}6$ m/s)`, {
        takeaway: r`Impulso perpendicular desvia sem frear.`,
      }),
      exm(r`Pessoa de $70$ kg pula de $1{,}25$ m e dobra os joelhos, parando em $0{,}2$ s ($g=10$). Força média nas pernas?`, r`$v=\sqrt{2gh}=5$ m/s. Some o peso.`, [r`$\Delta p=70\cdot5=350$ kg·m/s.`, r`$(F-700)\cdot0{,}2=350\Rightarrow F=1750+700=2450$ N.`], r`$2450$ N`, {
        takeaway: r`Chão empurrando: $F=mg+\frac{\Delta p}{\Delta t}$.`,
      }),
      exm(r`Se ela não dobrar os joelhos e parar em $0{,}01$ s?`, r`Mesmo $\Delta p$, tempo $20$ vezes menor.`, [r`$F=\frac{350}{0{,}01}+700=35\,000+700=35\,700$ N.`, r`Mais de $50$ vezes o peso: pode quebrar ossos.`], r`$35{,}7$ kN (perigoso)`, {
        takeaway: r`Dividir o tempo por $20$ multiplica a força por $\approx20$.`,
      }),
    ],
    [
      exm(r`Areia cai a $0{,}5$ kg/s numa esteira que anda a $2$ m/s. Força para manter a esteira com velocidade constante?`, r`A cada segundo, $0{,}5$ kg de areia precisa ganhar $2$ m/s.`, [r`$F=\frac{dp}{dt}=\dot mv=0{,}5\cdot2=1$ N.`], r`$1$ N`, {
        understand: r`A esteira não acelera, mas a areia que cai precisa ser acelerada até a velocidade dela: isso exige força.`,
        takeaway: r`Massa variável: $F=\dot m\,v$.`,
      }),
      exm(r`Potência dessa força e taxa de aumento da energia cinética da areia. Por que diferem?`, r`$P=Fv$; $\frac{dK}{dt}=\frac12\dot mv^2$.`, [r`$P=Fv=1\cdot2=2$ W.`, r`$\frac{dK}{dt}=\frac12\cdot0{,}5\cdot4=1$ W.`, r`A diferença ($1$ W) é dissipada pelo atrito enquanto a areia escorrega até pegar a velocidade da esteira.`], r`$2$ W contra $1$ W; metade vira calor`, {
        takeaway: r`Momento se conserva sempre; energia mecânica, nem sempre.`,
      }),
      exm(r`Corrente de massa $\lambda$ por metro é solta com a ponta tocando uma balança. Mostre que, quando um comprimento $y$ já caiu, a balança marca $3\lambda yg$.`, r`Peso do que está na balança $+$ taxa de momento que chega.`, [r`Peso da parte já caída: $\lambda yg$.`, r`Elos chegando com $v^2=2gy$, a uma taxa $\lambda v$ kg/s, sendo parados: $\frac{dp}{dt}=\lambda v\cdot v=2\lambda gy$.`, r`Total: $3\lambda gy$.`], r`$3\lambda gy$`, {
        takeaway: r`Balança $=$ peso apoiado $+$ força para parar o que chega.`,
      }),
      exm(r`Foguete lança gás a $u=2000$ m/s em relação a ele a $10$ kg/s. Empuxo?`, r`$F=u\dot m$.`, [r`$F=2000\cdot10=20\,000$ N.`], r`$20$ kN`, {
        takeaway: r`Empuxo $=$ velocidade de exaustão $\times$ vazão.`,
      }),
      exm(r`Equação do foguete: velocidade final ao queimar de $m_0$ até $m_f$, sem gravidade.`, r`$m\,dv=-u\,dm$.`, [r`Expelindo $|dm|$ com velocidade $u$ para trás, o foguete ganha $dv$: $m\,dv=-u\,dm$.`, r`$\int dv=-u\int_{m_0}^{m_f}\frac{dm}{m}\Rightarrow\Delta v=u\ln\frac{m_0}{m_f}$.`], r`$\Delta v=u\ln(m_0/m_f)$`, {
        takeaway: r`Foguete: o ganho de velocidade cresce só com o **logaritmo** da razão de massas.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1ConservacaoMomento: Lesson = {
  slug: "conservacao-do-momento-linear",
  title: "Conservação do Momento Linear",
  summary: "Sistemas isolados, explosões, recuo e problemas de pessoas em barcos.",
  goals: [
    "Reconhecer quando o momento total se conserva",
    "Resolver explosões e recuos",
    "Usar a conservação em cada direção separadamente",
  ],
  sections: [
    {
      id: "porque",
      title: "Por que o momento total se conserva",
      blocks: [
        {
          type: "text",
          text: r`Pense em dois patinadores parados que se empurram. Pela 3ª lei, um faz no outro a mesma força, em sentido oposto, **durante o mesmo tempo**. Então os impulsos são iguais e opostos, e as variações de momento também: o que um ganha para a frente, o outro ganha para trás. O momento **total** não muda.`,
        },
        {
          type: "formula",
          title: "Conservação",
          text: r`$$\sum\vec F_{ext}=\vec 0\ \Rightarrow\ \vec P=\sum m_i\vec v_i=\text{constante}$$`,
        },
        {
          type: "text",
          text: r`**O segredo é escolher o sistema.** Forças **internas** (entre as partes do sistema) vêm em pares e se cancelam no total. Só as **externas** podem mudar $\vec P$. Inclua no sistema todos os corpos que se empurram entre si.`,
        },
      ],
    },
    {
      id: "quando",
      title: "Quando posso usar",
      blocks: [
        {
          type: "list",
          items: [
            r`**Resultante externa nula:** conserva o vetor inteiro.`,
            r`**Só uma direção livre:** se nada externo age na horizontal (mas o peso e a normal agem na vertical), conserva-se só $P_x$. Ex.: tijolo caindo num carrinho.`,
            r`**Choques e explosões rápidos:** peso e atrito existem, mas agem por um instante tão curto que o impulso deles é desprezível. O momento se conserva **durante** o choque.`,
          ],
        },
        {
          type: "warning",
          text: r`**Momento se conserva, energia cinética nem sempre.** Numa explosão, $\vec P$ continua zero, mas a energia cinética surge do nada... na verdade, da energia química. Não iguale energias cinéticas antes e depois só porque o momento se conservou.`,
        },
        {
          type: "text",
          text: r`**Recuo e explosões:** se tudo começa parado, $\vec P=0$ antes; logo, depois, as partes saem com momentos que somam zero. Corpo leve sai rápido; corpo pesado, devagar ($m_1v_1=m_2v_2$).`,
        },
        {
          type: "example",
          statement: r`Canhão de $500$ kg dispara um projétil de $5$ kg a $300$ m/s. Velocidade de recuo?`,
          steps: [
            r`**Sistema:** canhão $+$ projétil, parado antes: $P=0$.`,
            r`**Depois:** $0=5\cdot300+500V$.`,
            r`$V=-3$ m/s: o sinal negativo diz que recua, no sentido oposto ao tiro.`,
          ],
          answer: r`$V=-3$ m/s (recua a $3$ m/s)`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Patinadores de $50$ e $70$ kg parados se empurram; o de $50$ sai a $1{,}4$ m/s. Velocidade do outro?`, r`Começam parados: momentos finais opostos.`, [r`$0=50\cdot1{,}4+70v\Rightarrow v=-1$ m/s.`], r`$1$ m/s no sentido oposto`, {
        takeaway: r`Partindo do repouso: $m_1v_1=m_2v_2$ em módulo.`,
      }),
      exm(r`Rifle de $4$ kg dispara bala de $10$ g a $800$ m/s. Recuo?`, r`$4V=0{,}01\cdot800$.`, [r`Momento da bala: $0{,}01\cdot800=8$ kg·m/s.`, r`Rifle: $4V=8\Rightarrow V=2$ m/s para trás.`], r`$2$ m/s`, {
        pitfalls: [r`Usar $10$ em vez de $0{,}01$ kg.`],
        takeaway: r`Recuo: mesmo momento da bala, em sentido oposto.`,
      }),
      exm(r`O momento de um sistema se conserva se houver forças internas?`, r`Forças internas vêm em pares de ação e reação.`, [r`Os pares têm soma zero, então não mudam o momento total.`, r`O que importa é a resultante **externa** ser nula.`], r`Sim`, {
        takeaway: r`Forças internas trocam momento entre as partes, mas não mudam o total.`,
      }),
      exm(r`Bomba parada explode em dois pedaços iguais. Se um sai a $10$ m/s para leste, e o outro?`, r`$\vec P=0$ antes e depois.`, [r`$m\cdot10+m\cdot v=0\Rightarrow v=-10$ m/s.`], r`$10$ m/s para oeste`, {
        takeaway: r`Massas iguais partindo do repouso: velocidades iguais e opostas.`,
      }),
      exm(r`Carrinho de $2$ kg a $3$ m/s recebe por cima um tijolo de $1$ kg (caindo vertical). Nova velocidade?`, r`Na horizontal não há força externa: conserve só $P_x$.`, [r`Antes: $P_x=2\cdot3=6$ (o tijolo não tem velocidade horizontal).`, r`Depois: $3v=6\Rightarrow v=2$ m/s.`], r`$2$ m/s`, {
        pitfalls: [r`Achar que a velocidade não muda porque "o tijolo caiu de cima".`],
        takeaway: r`Conserve o momento na direção em que não há força externa.`,
      }),
    ],
    [
      exm(r`Pessoa de $60$ kg pula a $3$ m/s de um barco parado de $120$ kg. Velocidade do barco?`, r`$0=60\cdot3-120V$.`, [r`$120V=180\Rightarrow V=1{,}5$ m/s, para o lado oposto ao pulo.`], r`$1{,}5$ m/s no sentido oposto`, {
        takeaway: r`É por isso que é difícil pular de um barco pequeno.`,
      }),
      exm(r`Projétil a $20$ m/s explode em dois pedaços iguais; um fica parado. Velocidade do outro?`, r`$m\cdot20=\frac m2\cdot0+\frac m2v$.`, [r`Antes: $P=20m$. Depois: $\frac m2v$.`, r`$v=40$ m/s.`], r`$40$ m/s`, {
        takeaway: r`Explosão em movimento: o momento total é o de antes, não zero.`,
      }),
      exm(r`Corpo parado de $3$ kg explode em três de $1$ kg: um a $3\hat i$, outro a $4\hat j$ m/s. O terceiro?`, r`Os três momentos somam zero.`, [r`$1\cdot3\hat i+1\cdot4\hat j+1\cdot\vec v=\vec 0$.`, r`$\vec v=-3\hat i-4\hat j$, módulo $5$ m/s.`], r`$-3\hat i-4\hat j$ m/s ($5$ m/s)`, {
        takeaway: r`Explosão em 2D: conserve cada componente.`,
      }),
      exm(r`Vagão de $10$ t a $2$ m/s engata num de $5$ t parado. Velocidade do conjunto?`, r`Saem juntos: $m_1v_1=(m_1+m_2)V$.`, [r`$10\cdot2=15V\Rightarrow V\approx1{,}33$ m/s.`, r`(Toneladas nos dois lados: não precisa converter.)`], r`$\approx1{,}33$ m/s`, {
        takeaway: r`Engate: a massa aumenta, a velocidade cai na mesma proporção.`,
      }),
      exm(r`Astronauta de $80$ kg parado joga uma chave de $0{,}5$ kg a $8$ m/s. Velocidade dele?`, r`$80V=0{,}5\cdot8$.`, [r`$80V=4\Rightarrow V=0{,}05$ m/s, no sentido oposto.`], r`$0{,}05$ m/s no sentido oposto`, {
        takeaway: r`No espaço, jogar algo é a única forma de se mover.`,
      }),
    ],
    [
      exm(r`Pessoa de $60$ kg anda $4$ m num barco de $140$ kg (sem atrito com a água). Quanto o barco anda?`, r`O centro de massa do sistema não se move.`, [r`Pessoa anda $4-d$ em relação à margem; barco anda $d$ para trás.`, r`CM fixo: $60(4-d)=140d\Rightarrow240=200d\Rightarrow d=1{,}2$ m.`], r`$1{,}2$ m no sentido oposto`, {
        understand: r`Os $4$ m são em relação ao **barco**. Em relação à margem, a pessoa anda menos, porque o barco foge para trás.`,
        pitfalls: [r`Usar $60\cdot4=140d$, com os $4$ m como se fossem em relação à margem.`],
        takeaway: r`Sistema isolado parado: o CM não sai do lugar.`,
      }),
      exm(r`Granada a $10$ m/s para leste explode em dois pedaços de mesma massa; um vai para o norte a $10$ m/s. E o outro?`, r`$2m\cdot10\hat i=m\cdot10\hat j+m\vec v$.`, [r`$\vec v=20\hat i-10\hat j$ m/s.`, r`Módulo: $\sqrt{500}\approx22{,}4$ m/s. Ângulo: $\arctan\frac{10}{20}\approx26{,}6°$ ao sul do leste.`], r`$\approx22{,}4$ m/s, $26{,}6°$ ao sul do leste`, {
        takeaway: r`Isole o vetor desconhecido e calcule módulo e direção.`,
      }),
      exm(r`Projétil lançado a $20$ m/s a $45°$ explode no topo em dois pedaços iguais; um cai na vertical. Onde cai o outro? ($g=10$)`, r`No topo, só há $v_x$. Um pedaço para na horizontal: o outro dobra $v_x$.`, [r`Sem explodir, o alcance seria $\frac{v_0^2}{g}=40$ m, com o topo em $x=20$ m.`, r`No topo, $v_x\approx14{,}1$ m/s. Um pedaço fica com $v_x=0$; o outro, com $2\cdot14{,}1$ (conservação de $P_x$).`, r`A queda leva o mesmo tempo da subida, em que o projétil andou $20$ m; com o dobro de $v_x$, ele anda $40$ m: cai em $20+40=60$ m.`], r`A $60$ m do lançamento`, {
        takeaway: r`Outro jeito: o CM cai em $40$ m; um pedaço em $20$, o outro em $60$.`,
      }),
      exm(r`Bala de $20$ g atravessa um bloco de $1$ kg parado: entra a $500$ e sai a $300$ m/s. Velocidade do bloco?`, r`$0{,}02\cdot500=0{,}02\cdot300+1\cdot V$.`, [r`$10=6+V\Rightarrow V=4$ m/s.`], r`$4$ m/s`, {
        takeaway: r`O momento que a bala perde vai para o bloco.`,
      }),
      exm(r`Carrinho de $10$ kg a $2$ m/s; uma pessoa de $50$ kg pula nele correndo a $4$ m/s no mesmo sentido. Velocidade final?`, r`$10\cdot2+50\cdot4=60v$.`, [r`$20+200=220=60v\Rightarrow v\approx3{,}67$ m/s.`], r`$\approx3{,}67$ m/s`, {
        takeaway: r`Corpos que ficam juntos: momento total $\div$ massa total.`,
      }),
    ],
    [
      exm(r`Núcleo parado ($m$) decai em partícula alfa ($4$ u) e núcleo filho ($222$ u). Que fração da energia cinética fica com a alfa?`, r`Momentos iguais: $K=\frac{p^2}{2m}\propto\frac1m$.`, [r`Mesmo $p$ para os dois: $K_\alpha:K_{filho}=222:4$.`, r`$\frac{K_\alpha}{K_{total}}=\frac{222}{226}\approx98\%$.`], r`$\approx98\%$`, {
        takeaway: r`Mesmo momento: o mais leve leva quase toda a energia.`,
      }),
      exm(r`Duas pessoas de $m$ num carrinho de $M$ sem atrito pulam para trás com velocidade $u$ relativa ao carrinho: juntas ou uma de cada vez. Qual deixa o carrinho mais rápido?`, r`Faça os dois casos com cuidado com a velocidade relativa.`, [r`Juntas: $V=\frac{2mu}{M+2m}$.`, r`Uma de cada vez: a primeira dá $\frac{mu}{M+2m}$; a segunda, empurrando uma massa menor, dá $\frac{mu}{M+m}$. Soma maior.`], r`Uma de cada vez`, {
        takeaway: r`É por isso que foguetes têm estágios.`,
      }),
      exm(r`Bloco de $M$ numa mesa lisa com rampa curva; um bloquinho $m$ sobe a rampa a $v_0$. Altura máxima (sem atrito)?`, r`No topo, os dois têm a mesma velocidade horizontal; use $P_x$ e energia.`, [r`$P_x$: $mv_0=(M+m)V\Rightarrow V=\frac{mv_0}{M+m}$.`, r`Energia: $\frac12mv_0^2=\frac12(M+m)V^2+mgh$.`, r`$h=\frac{v_0^2}{2g}\frac{M}{M+m}$.`], r`$h=\frac{v_0^2}{2g}\frac{M}{M+m}$`, {
        takeaway: r`Rampa que pode se mover: parte da energia fica no movimento do conjunto.`,
      }),
      exm(r`Corpo de $5$ kg a $8\hat i$ m/s explode em dois: $2$ kg com $10\hat j$ m/s. Velocidade do outro?`, r`$40\hat i=20\hat j+3\vec v$.`, [r`$\vec P=5\cdot8\hat i=40\hat i$.`, r`$3\vec v=40\hat i-20\hat j\Rightarrow\vec v\approx13{,}3\hat i-6{,}67\hat j$ m/s.`], r`$13{,}3\hat i-6{,}67\hat j$ m/s`, {
        takeaway: r`O momento total antes da explosão continua depois.`,
      }),
      exm(r`Um homem num carrinho sem atrito joga bolas para trás continuamente. O carrinho acelera para a frente mesmo sem nada empurrar de fora. Por quê?`, r`Sistema homem $+$ carrinho $+$ bolas.`, [r`O momento total do sistema se conserva.`, r`Cada bola leva momento para trás; o carrinho ganha a mesma quantidade para a frente.`], r`Como um foguete: momento total constante`, {
        takeaway: r`Foguete: joga massa para trás para ir para a frente.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1Colisoes: Lesson = {
  slug: "colisoes",
  title: "Colisões",
  summary: "Colisões elásticas e inelásticas, coeficiente de restituição, pêndulo balístico e colisões em 2D.",
  goals: [
    "Classificar colisões pela energia",
    "Resolver colisões elásticas e totalmente inelásticas em 1D",
    "Usar o coeficiente de restituição",
    "Resolver colisões em duas dimensões",
  ],
  sections: [
    {
      id: "regra",
      title: "A regra de ouro: momento sempre, energia às vezes",
      blocks: [
        {
          type: "text",
          text: r`Uma colisão dura um instante muito curto, e as forças entre os corpos são enormes perto do peso ou do atrito. Por isso, **em toda colisão o momento total se conserva**. Já a energia cinética depende do tipo de choque: parte pode virar calor, som e deformação.`,
        },
        {
          type: "list",
          items: [
            r`**Elástica:** a energia cinética **também** se conserva. Os corpos "quicam" perfeitamente (bolas de bilhar, partículas atômicas).`,
            r`**Inelástica:** parte da energia cinética se perde. É o caso da maioria dos choques reais.`,
            r`**Totalmente inelástica:** os corpos saem **grudados**, com a mesma velocidade. É a que mais perde energia (mas o momento continua conservado!).`,
          ],
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "se os corpos grudaram e perderam energia, o momento não se perde também?" **Não.** Momento é vetor e se conserva em qualquer choque isolado. A energia perdida virou calor e deformação, que não "carregam" momento.`,
        },
      ],
    },
    {
      id: "um",
      title: "Colisões em uma dimensão",
      blocks: [
        {
          type: "formula",
          title: "Totalmente inelástica",
          text: r`$$m_1v_1+m_2v_2=(m_1+m_2)V$$ Uma equação, uma incógnita. É a mais fácil.`,
        },
        {
          type: "formula",
          title: "Elástica com o alvo parado",
          text: r`$$v_{1f}=\frac{m_1-m_2}{m_1+m_2}v_{1i},\qquad v_{2f}=\frac{2m_1}{m_1+m_2}v_{1i}$$`,
        },
        {
          type: "list",
          items: [
            r`**Massas iguais:** trocam de velocidade (a que vinha para; a outra sai).`,
            r`**Projétil leve num alvo pesado:** o leve volta quase com a mesma velocidade (bola na parede).`,
            r`**Projétil pesado num alvo leve:** o pesado quase não freia e o leve sai com quase o dobro da velocidade.`,
          ],
        },
        {
          type: "formula",
          title: "Coeficiente de restituição",
          text: r`$$e=\frac{v_{2f}-v_{1f}}{v_{1i}-v_{2i}}=\frac{\text{velocidade de afastamento}}{\text{velocidade de aproximação}}$$ $e=1$: elástica; $e=0$: grudam; entre os dois: inelástica.`,
        },
        {
          type: "text",
          text: r`**Atalho para elásticas:** em vez de usar a conservação da energia (com quadrados), use $e=1$: a velocidade relativa só inverte. Junto com o momento, dá um sistema **linear**, bem mais fácil.`,
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Pêndulo balístico e colisões em 2D",
      blocks: [
        {
          type: "text",
          text: r`**Pêndulo balístico:** separe em duas etapas e **não misture**. (1) O choque (grudam): só momento, porque a energia se perde. (2) A subida depois do choque: só energia, porque o momento não se conserva (o fio e o peso agem).`,
        },
        {
          type: "example",
          statement: r`Pêndulo balístico: bala de $10$ g se aloja num bloco de $2$ kg, que sobe $5$ cm ($g=10$). Velocidade da bala?`,
          steps: [
            r`**Subida (energia):** $\frac12V^2=gh\Rightarrow V=\sqrt{2\cdot10\cdot0{,}05}=1$ m/s logo após o choque.`,
            r`**Choque (momento):** $0{,}01\,v=(0{,}01+2)\cdot1\Rightarrow v=201$ m/s.`,
            r`Confira: a energia cinética caiu de uns $202$ J para $1$ J. Quase tudo virou calor no bloco.`,
          ],
          answer: r`$v=201$ m/s`,
        },
        {
          type: "text",
          text: r`**Em 2D:** conserve $P_x$ e $P_y$ **separadamente**. Um fato útil: numa colisão **elástica** entre **massas iguais** com uma parada, as duas saem formando $90°$ entre si (sinuca).`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Bolas iguais, choque elástico frontal, uma parada. O que acontece?`, r`Use as fórmulas com $m_1=m_2$.`, [r`$v_{1f}=\frac{m-m}{2m}v=0$ e $v_{2f}=\frac{2m}{2m}v=v$.`], r`A que vinha para e a outra sai com a velocidade dela`, {
        takeaway: r`Elástica com massas iguais: trocam de velocidade.`,
      }),
      exm(r`Carro de $1000$ kg a $10$ m/s bate num parado de $1000$ kg e saem juntos. Velocidade?`, r`Totalmente inelástica: $m_1v_1=(m_1+m_2)V$.`, [r`$1000\cdot10=2000V\Rightarrow V=5$ m/s.`], r`$5$ m/s`, {
        takeaway: r`Grudaram: momento total $\div$ massa total.`,
      }),
      exm(r`Energia perdida no choque anterior.`, r`Calcule $K$ antes e depois.`, [r`Antes: $\frac12\cdot1000\cdot100=50\,000$ J. Depois: $\frac12\cdot2000\cdot25=25\,000$ J.`, r`Perdeu $25\,000$ J: metade.`], r`$25$ kJ`, {
        takeaway: r`Momento conservado não significa energia conservada.`,
      }),
      exm(r`Bola cai e volta com metade da velocidade. Coeficiente de restituição?`, r`$e=\frac{\text{afastamento}}{\text{aproximação}}$ (o chão fica parado).`, [r`$e=\frac{v/2}{v}=0{,}5$.`], r`$e=0{,}5$`, {
        takeaway: r`Contra uma superfície fixa: $e=\frac{v_{\text{saída}}}{v_{chegada}}$.`,
      }),
      exm(r`Em que tipo de colisão a energia cinética se conserva?`, r`Definição.`, [r`Na elástica ($e=1$).`], r`Elástica`, {
        takeaway: r`Elástica: conserva $\vec P$ e $K$. Inelástica: só $\vec P$.`,
      }),
    ],
    [
      exm(r`$2$ kg a $6$ m/s bate elasticamente em $1$ kg parado. Velocidades finais?`, r`Fórmulas do alvo parado.`, [r`$v_1=\frac{2-1}{3}\cdot6=2$ m/s.`, r`$v_2=\frac{2\cdot2}{3}\cdot6=8$ m/s.`, r`Confira o momento: $12=2\cdot2+1\cdot8$. ✓`], r`$2$ m/s e $8$ m/s`, {
        takeaway: r`Sempre confira o momento no final.`,
      }),
      exm(r`$1$ kg a $6$ m/s bate elasticamente em $2$ kg parado.`, r`Agora o projétil é o mais leve.`, [r`$v_1=\frac{1-2}{3}\cdot6=-2$ m/s (volta).`, r`$v_2=\frac{2\cdot1}{3}\cdot6=4$ m/s.`], r`$-2$ m/s (volta) e $4$ m/s`, {
        takeaway: r`Projétil mais leve que o alvo: volta.`,
      }),
      exm(r`$3$ kg a $4$ m/s e $1$ kg a $-4$ m/s colidem e grudam. Velocidade?`, r`Use os sinais: um vem de cada lado.`, [r`$3\cdot4+1\cdot(-4)=4V\Rightarrow8=4V\Rightarrow V=2$ m/s.`], r`$2$ m/s`, {
        pitfalls: [r`Somar os momentos sem sinal: $12+4=16$.`],
        takeaway: r`Sentidos opostos: momentos com sinais opostos.`,
      }),
      exm(r`Bola solta de $1{,}8$ m quica até $0{,}8$ m. Coeficiente de restituição?`, r`$v=\sqrt{2gh}$, então $e=\sqrt{h_2/h_1}$.`, [r`$e=\frac{\sqrt{2gh_2}}{\sqrt{2gh_1}}=\sqrt{\frac{0{,}8}{1{,}8}}=\sqrt{0{,}444}\approx0{,}67$.`], r`$e\approx0{,}67$`, {
        pitfalls: [r`Fazer $\frac{0{,}8}{1{,}8}$ sem a raiz.`],
        takeaway: r`Quiques: $e=\sqrt{h_{depois}/h_{antes}}$.`,
      }),
      exm(r`Fração da energia perdida numa colisão totalmente inelástica com alvo parado de mesma massa.`, r`$V=v/2$; compare as energias.`, [r`Antes: $\frac12mv^2$. Depois: $\frac12(2m)\left(\frac v2\right)^2=\frac14mv^2$.`, r`Ficou metade: perdeu $50\%$.`], r`$50\%$`, {
        takeaway: r`Alvo parado, grudam: sobra a fração $\frac{m_1}{m_1+m_2}$ da energia.`,
      }),
    ],
    [
      exm(r`Choque com $e=0{,}5$: $2$ kg a $4$ m/s em $2$ kg parado. Velocidades finais?`, r`Momento e restituição: duas equações lineares.`, [r`Momento: $2\cdot4=2v_1+2v_2\Rightarrow v_1+v_2=4$.`, r`Restituição: $v_2-v_1=0{,}5\cdot(4-0)=2$.`, r`Somando: $2v_2=6\Rightarrow v_2=3$, $v_1=1$ m/s.`], r`$v_1=1$ e $v_2=3$ m/s`, {
        takeaway: r`Qualquer choque 1D: momento $+$ restituição $=$ sistema linear.`,
      }),
      exm(r`Bola de bilhar a $2$ m/s bate elasticamente (fora do centro) noutra igual parada; uma sai a $30°$. Ângulo e velocidade da outra?`, r`Massas iguais, elástica, alvo parado: saem a $90°$ entre si.`, [r`A outra sai a $90°-30°=60°$ do lado oposto.`, r`Os momentos formam um triângulo retângulo com hipotenusa $2$: $v_1=2\cos30°\approx1{,}73$ e $v_2=2\sin30°=1$ m/s.`], r`A outra sai a $60°$ do lado oposto, com $1$ m/s (a primeira com $1{,}73$ m/s)`, {
        takeaway: r`Sinuca: depois do choque, as bolas saem em ângulo reto.`,
      }),
      exm(r`Carro de $1500$ kg a $20$ m/s para leste bate num de $2500$ kg a $10$ m/s para norte; grudam. Velocidade final?`, r`Componente por componente.`, [r`$P_x=1500\cdot20=30\,000$; $P_y=2500\cdot10=25\,000$; $M=4000$ kg.`, r`$v=\frac{\sqrt{30\,000^2+25\,000^2}}{4000}\approx9{,}8$ m/s.`, r`Direção: $\arctan\frac{25}{30}\approx39{,}8°$ ao norte do leste.`], r`$\approx9{,}8$ m/s a $39{,}8°$ ao norte do leste`, {
        takeaway: r`Cruzamento: conserve $P_x$ e $P_y$ separados e junte no fim.`,
      }),
      exm(r`Nêutron (massa $1$) bate elasticamente de frente num núcleo de carbono parado (massa $12$). Fração de energia transferida?`, r`$\frac{K_2}{K_1}=\frac{4m_1m_2}{(m_1+m_2)^2}$.`, [r`Com $v_2=\frac{2m_1}{m_1+m_2}v$: $\frac{K_2}{K_1}=\frac{m_2}{m_1}\left(\frac{2m_1}{m_1+m_2}\right)^2=\frac{4m_1m_2}{(m_1+m_2)^2}$.`, r`$\frac{4\cdot12}{13^2}=\frac{48}{169}\approx28\%$.`], r`$\approx28\%$`, {
        takeaway: r`A transferência é máxima com massas iguais (por isso se usa água para frear nêutrons).`,
      }),
      exm(r`Bloco de $1$ kg a $5$ m/s bate em mola presa a um bloco de $4$ kg parado (mesa lisa). Compressão máxima com $k=400$ N/m?`, r`Na compressão máxima, os dois têm a mesma velocidade.`, [r`Momento: $1\cdot5=5V\Rightarrow V=1$ m/s.`, r`Energia: $\frac12\cdot1\cdot25=\frac12\cdot5\cdot1+\frac12kx^2\Rightarrow12{,}5-2{,}5=200x^2$.`, r`$x^2=0{,}05\Rightarrow x\approx0{,}22$ m.`], r`$x\approx0{,}22$ m`, {
        understand: r`Enquanto um é mais rápido que o outro, a mola continua comprimindo. A compressão é máxima quando a velocidade relativa zera.`,
        takeaway: r`Máxima compressão: velocidades iguais (como num choque que "gruda" por um instante).`,
      }),
    ],
    [
      exm(r`Mostre que, num choque elástico 1D, a velocidade relativa se inverte: $v_{2f}-v_{1f}=-(v_{2i}-v_{1i})$.`, r`Use momento e energia, fatorando $a^2-b^2$.`, [r`Momento: $m_1(v_{1i}-v_{1f})=m_2(v_{2f}-v_{2i})$.`, r`Energia: $m_1(v_{1i}-v_{1f})(v_{1i}+v_{1f})=m_2(v_{2f}-v_{2i})(v_{2f}+v_{2i})$.`, r`Dividindo: $v_{1i}+v_{1f}=v_{2i}+v_{2f}$, que se reorganiza no resultado.`], r`$v_{1i}+v_{1f}=v_{2i}+v_{2f}$, isto é, $e=1$`, {
        takeaway: r`Elástica 1D $\iff e=1$: troque a equação de energia por essa.`,
      }),
      exm(r`Bola de basquete ($M$) com bola de tênis ($m\ll M$) em cima, soltas de $h$. Até que altura a de tênis sobe (choques elásticos)?`, r`A de basquete quica e volta com $v$, encontrando a de tênis descendo com $v$.`, [r`As duas chegam ao chão com $v=\sqrt{2gh}$. A grande quica e sobe com $v$.`, r`No referencial da grande, a pequena chega a $2v$ e volta a $2v$. No chão: $2v+v=3v$.`, r`Altura $\propto v^2$: $9h$.`], r`$9h$`, {
        takeaway: r`Choque com algo muito pesado: vá ao referencial dele, onde a bola só "quica".`,
      }),
      exm(r`Dois corpos colidem e grudam. Mostre que a energia perdida é $\frac12\mu v_{rel}^2$, com $\mu=\frac{m_1m_2}{m_1+m_2}$.`, r`Separe a energia em parte do CM $+$ parte relativa.`, [r`$K=\frac12Mv_{CM}^2+\frac12\mu v_{rel}^2$.`, r`O momento conserva $v_{CM}$; ao grudar, $v_{rel}=0$.`, r`Perde-se exatamente $\frac12\mu v_{rel}^2$.`], r`$\Delta K=\frac12\mu v_{rel}^2$`, {
        takeaway: r`A energia do CM nunca pode ser perdida num choque isolado; só a relativa.`,
      }),
      exm(r`Pêndulo balístico com bala de $5$ g e bloco de $1$ kg num fio de $1$ m; o bloco sobe até $60°$ ($g=10$). Velocidade da bala?`, r`Altura: $h=L(1-\cos60°)=0{,}5$ m.`, [r`Subida: $V=\sqrt{2gh}=\sqrt{10}\approx3{,}16$ m/s.`, r`Choque: $0{,}005v=1{,}005\cdot3{,}16\Rightarrow v\approx636$ m/s.`], r`$\approx636$ m/s`, {
        takeaway: r`Ângulo do pêndulo vira altura: $h=L(1-\cos\theta)$.`,
      }),
      exm(r`Partícula de massa $m$ a $v$ bate elasticamente em outra de massa $M$ parada e sai a $90°$ da direção inicial. Que fração da energia ela perde?`, r`Conserve $p_x$, $p_y$ e a energia.`, [r`$x$: $Mv_2\cos\phi=mv$. $y$: $Mv_2\sin\phi=mv_1$. Energia: $mv^2=mv_1^2+Mv_2^2$.`, r`Somando os quadrados das duas primeiras: $M^2v_2^2=m^2(v^2+v_1^2)$. Na energia: $v_1^2=v^2\frac{M-m}{M+m}$.`, r`Perde a fração $1-\frac{M-m}{M+m}=\frac{2m}{M+m}$.`], r`Perde a fração $\frac{2m}{M+m}$ (exige $M>m$)`, {
        takeaway: r`Em 2D elástico: três equações (duas de momento e uma de energia).`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1CentroMassa: Lesson = {
  slug: "centro-de-massa",
  title: "Centro de Massa",
  summary: "Centro de massa de partículas e corpos contínuos, movimento do centro de massa.",
  goals: [
    "Calcular o centro de massa de sistemas discretos e contínuos",
    "Usar simetria e figuras compostas",
    "Aplicar a segunda lei ao centro de massa",
  ],
  sections: [
    {
      id: "posicao",
      title: "Onde fica o centro de massa",
      blocks: [
        {
          type: "text",
          text: r`O centro de massa (CM) é a **posição média** de um sistema, pesando cada pedaço pela sua massa. Se você pudesse equilibrar o objeto na ponta de um dedo (num campo gravitacional uniforme), seria por ali. Em dois corpos, o CM fica mais perto do **mais pesado**.`,
        },
        {
          type: "formula",
          title: "Centro de massa",
          text: r`$$\vec r_{CM}=\frac{\sum m_i\vec r_i}{\sum m_i},\qquad \vec r_{CM}=\frac1M\int\vec r\,dm$$ Calcule $x_{CM}$, $y_{CM}$ e $z_{CM}$ separadamente.`,
        },
        {
          type: "list",
          items: [
            r`**Simetria:** num corpo homogêneo, o CM está no centro de simetria (meio da barra, centro do disco). Use isso antes de integrar.`,
            r`**Figuras compostas:** trate cada parte como uma partícula no seu próprio CM.`,
            r`**Buracos:** trate o recorte como uma "massa negativa" no CM do buraco.`,
            r`O CM **não precisa estar no material**: num anel ou numa ferradura, fica no vazio.`,
          ],
        },
        {
          type: "example",
          statement: r`Massas de $1$ kg em $(0,0)$, $2$ kg em $(3,0)$ e $3$ kg em $(0,4)$ m. Centro de massa?`,
          steps: [
            r`**Massa total:** $6$ kg.`,
            r`$x_{CM}=\frac{1\cdot0+2\cdot3+3\cdot0}{6}=1$ m.`,
            r`$y_{CM}=\frac{1\cdot0+2\cdot0+3\cdot4}{6}=2$ m.`,
          ],
          answer: r`$(1,\ 2)$ m`,
        },
      ],
    },
    {
      id: "movimento",
      title: "O CM se move como uma partícula",
      blocks: [
        {
          type: "formula",
          title: "Movimento do CM",
          text: r`$$M\vec a_{CM}=\sum\vec F_{ext},\qquad \vec P=M\vec v_{CM}$$`,
        },
        {
          type: "text",
          text: r`Esse é o resultado mais útil do capítulo: não importa o quanto as partes giram, se deformam ou explodem, o **CM** se move como se toda a massa estivesse nele e só as forças **externas** agissem. Um saltador fazendo piruetas: o CM faz uma parábola perfeita. Um projétil que explode no ar: o CM dos pedaços continua na parábola original.`,
        },
        {
          type: "warning",
          text: r`**Consequência prática:** se não há força externa horizontal e tudo começa parado, o CM **não anda** na horizontal. É assim que se resolve "pessoa andando num barco": quando ela anda para um lado, o barco vai para o outro, mantendo o CM fixo.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`$2$ kg em $x=0$ e $2$ kg em $x=4$ m. CM?`, r`Massas iguais: ponto médio.`, [r`$x_{CM}=\frac{2\cdot0+2\cdot4}{4}=2$ m.`], r`$x=2$ m`, {
        takeaway: r`Massas iguais: CM no meio.`,
      }),
      exm(r`$1$ kg em $x=0$ e $3$ kg em $x=4$ m. CM?`, r`Média ponderada pelas massas.`, [r`$x_{CM}=\frac{1\cdot0+3\cdot4}{4}=3$ m, mais perto do mais pesado.`], r`$x=3$ m`, {
        takeaway: r`O CM puxa para o lado da maior massa.`,
      }),
      exm(r`Onde fica o CM de uma barra homogênea de $2$ m?`, r`Simetria.`, [r`Barra homogênea é simétrica em relação ao meio: CM a $1$ m de cada ponta.`], r`A $1$ m de cada ponta`, {
        takeaway: r`Use simetria antes de qualquer conta.`,
      }),
      exm(r`O CM de um anel fica dentro do material?`, r`Simetria de rotação.`, [r`Por simetria, o CM está no centro do anel, onde não há massa nenhuma.`], r`Não, fica no centro vazio`, {
        takeaway: r`O CM é um ponto geométrico, não precisa estar no objeto.`,
      }),
      exm(r`Corpos de $2$ kg a $3$ m/s e $1$ kg a $-3$ m/s. Velocidade do CM?`, r`$v_{CM}=P/M$.`, [r`$P=2\cdot3+1\cdot(-3)=3$ kg·m/s. $M=3$ kg.`, r`$v_{CM}=1$ m/s.`], r`$1$ m/s`, {
        takeaway: r`$v_{CM}=\frac{\text{momento total}}{\text{massa total}}$.`,
      }),
    ],
    [
      exm(r`Terra ($6\times10^{24}$ kg) e Lua ($7{,}4\times10^{22}$ kg) a $3{,}84\times10^8$ m. Distância do CM ao centro da Terra?`, r`Origem na Terra: $x_{CM}=\frac{m_Ld}{M+m_L}$.`, [r`$x_{CM}=\frac{7{,}4\times10^{22}\cdot3{,}84\times10^8}{6{,}07\times10^{24}}\approx4{,}7\times10^6$ m.`, r`Menor que o raio da Terra ($6{,}4\times10^6$ m): o CM fica dentro da Terra.`], r`$\approx4{,}7\times10^6$ m (dentro da Terra)`, {
        takeaway: r`Ponha a origem num dos corpos: a conta fica com um termo só.`,
      }),
      exm(r`Placa quadrada de lado $2$ com um quadrado de lado $1$ recortado num canto. CM (origem no canto oposto ao recorte)?`, r`Placa inteira menos o recorte ("massa negativa").`, [r`Placa inteira: área $4$, CM em $(1,1)$. Recorte: área $1$, CM em $(1{,}5;\ 1{,}5)$.`, r`$x_{CM}=\frac{4\cdot1-1\cdot1{,}5}{4-1}=\frac{2{,}5}{3}\approx0{,}83$; por simetria, $y$ igual.`], r`$(0{,}83;\ 0{,}83)$`, {
        takeaway: r`Buraco: subtraia, como se fosse massa negativa.`,
      }),
      exm(r`Projétil explode no ar em dois pedaços; um cai a $50$ m e outro (mesma massa) a $70$ m do lançamento. Onde cairia sem explodir (pedaços caindo ao mesmo tempo)?`, r`O CM segue a parábola original.`, [r`A explosão é interna: o CM continua a mesma trajetória.`, r`Pedaços iguais caindo juntos: CM no meio, $\frac{50+70}{2}=60$ m.`], r`$60$ m`, {
        takeaway: r`Explosão não desvia o CM.`,
      }),
      exm(r`Barra de $L$ com densidade $\lambda=kx$. CM?`, r`$x_{CM}=\frac{\int x\lambda\,dx}{\int\lambda\,dx}$.`, [r`Massa: $\int_0^Lkx\,dx=\frac{kL^2}{2}$.`, r`Momento: $\int_0^Lkx^2dx=\frac{kL^3}{3}$.`, r`$x_{CM}=\frac{2L}{3}$: mais perto da ponta mais densa.`], r`$x=\frac23L$`, {
        takeaway: r`Densidade variável: integre $x\,dm$ e $dm$.`,
      }),
      exm(r`Duas massas de $1$ e $3$ kg ligadas por mola numa mesa lisa, puxadas por $8$ N. Aceleração do CM?`, r`A mola é interna; só importa a força externa.`, [r`$a_{CM}=\frac{F_{ext}}{M}=\frac{8}{4}=2$ m/s².`, r`Os blocos podem oscilar um em relação ao outro, mas o CM acelera certinho.`], r`$2$ m/s²`, {
        takeaway: r`$\vec a_{CM}=\sum\vec F_{ext}/M$, ignorando forças internas.`,
      }),
    ],
    [
      exm(r`CM de um semicírculo de arame (raio $R$).`, r`$dm=\lambda R\,d\theta$, $y=R\sin\theta$.`, [r`Por simetria, $x_{CM}=0$.`, r`$y_{CM}=\frac{1}{\pi R}\int_0^\pi R\sin\theta\cdot R\,d\theta=\frac{R}{\pi}\cdot2=\frac{2R}{\pi}$.`], r`$y=\frac{2R}{\pi}$`, {
        takeaway: r`Arcos: use o ângulo como variável de integração.`,
      }),
      exm(r`CM de uma placa semicircular homogênea.`, r`Faixas horizontais de largura $2\sqrt{R^2-y^2}$.`, [r`Área: $\frac{\pi R^2}{2}$.`, r`$y_{CM}=\frac{2}{\pi R^2}\int_0^Ry\cdot2\sqrt{R^2-y^2}\,dy=\frac{2}{\pi R^2}\cdot\frac23R^3=\frac{4R}{3\pi}$.`], r`$y=\frac{4R}{3\pi}$`, {
        takeaway: r`Placa: mais massa perto da base que no arame, então CM mais baixo ($\frac{4R}{3\pi}<\frac{2R}{\pi}$).`,
      }),
      exm(r`Triângulo homogêneo com vértices $(0,0)$, $(3,0)$ e $(0,3)$. CM?`, r`O CM de um triângulo é a média dos vértices (baricentro).`, [r`$\left(\frac{0+3+0}{3},\ \frac{0+0+3}{3}\right)=(1,\ 1)$.`], r`$(1,\ 1)$`, {
        takeaway: r`Triângulo homogêneo: baricentro $=$ média dos vértices.`,
      }),
      exm(r`Cão de $10$ kg anda $8$ m num bote de $30$ kg (sem atrito). Quanto o cão se move em relação à margem?`, r`CM parado: $10d_c=30d_b$, com $d_c+d_b=8$.`, [r`Os $8$ m são a distância relativa: $d_c+d_b=8$.`, r`CM fixo: $10d_c=30d_b\Rightarrow d_b=\frac{d_c}{3}$.`, r`$d_c+\frac{d_c}3=8\Rightarrow d_c=6$ m.`], r`$6$ m`, {
        takeaway: r`Deslocamentos em relação à margem são inversamente proporcionais às massas.`,
      }),
      exm(r`Escada de $10$ m e $20$ kg com uma pessoa de $80$ kg a $8$ m da base (ao longo da escada). CM do conjunto ao longo da escada?`, r`Escada: CM no meio ($5$ m).`, [r`$x_{CM}=\frac{20\cdot5+80\cdot8}{100}=\frac{740}{100}=7{,}4$ m.`], r`$7{,}4$ m da base`, {
        takeaway: r`Corpo extenso $=$ partícula no seu CM.`,
      }),
    ],
    [
      exm(r`CM de um cone sólido homogêneo de altura $h$ (medido do vértice).`, r`Fatias de raio proporcional a $z$: $dm\propto z^2dz$.`, [r`$\bar z=\frac{\int_0^hz\cdot z^2dz}{\int_0^hz^2dz}=\frac{h^4/4}{h^3/3}=\frac34h$.`], r`$\frac34h$ do vértice ($h/4$ da base)`, {
        takeaway: r`Sólidos de revolução: fatie em discos.`,
      }),
      exm(r`CM de um hemisfério sólido de raio $R$ (a partir da base plana).`, r`Discos de área $\pi(R^2-z^2)$.`, [r`$\bar z=\frac{\int_0^Rz(R^2-z^2)dz}{\int_0^R(R^2-z^2)dz}=\frac{R^4/4}{2R^3/3}=\frac38R$.`], r`$\frac38R$`, {
        takeaway: r`Hemisfério sólido: $\frac38R$ (casca: $\frac R2$).`,
      }),
      exm(r`Corda de $L$ sobre uma mesa lisa com um pedaço $y$ pendurado. Ache a aceleração em função de $y$ e mostre que $y$ cresce exponencialmente.`, r`Toda a corda acelera junto; só o peso do pedaço pendurado puxa.`, [r`Força: $\lambda yg$. Massa total: $\lambda L$.`, r`$\lambda L\ddot y=\lambda yg\Rightarrow\ddot y=\frac gLy$.`, r`Partindo do repouso: $y=y_0\cosh\left(\sqrt{g/L}\,t\right)$, que cresce exponencialmente.`], r`$\ddot y=\frac gLy$, solução em cosseno hiperbólico`, {
        takeaway: r`Força proporcional a $+y$: crescimento exponencial (o oposto da mola).`,
      }),
      exm(r`Quantas pilhas de dominós (de comprimento $L$) se pode empilhar com balanço máximo? Balanço total com $n$ peças.`, r`O CM das peças de cima deve ficar sobre a borda da de baixo.`, [r`Começando de cima: a 1ª peça avança $\frac L2$, a 2ª $\frac L4$, a 3ª $\frac L6$... a $k$-ésima $\frac{L}{2k}$.`, r`Total: $\frac L2\left(1+\frac12+\frac13+\dots+\frac1n\right)$, a série harmônica.`], r`$\frac L2\sum_{k=1}^n\frac1k$, que cresce sem limite`, {
        takeaway: r`Equilíbrio de pilhas: o CM de cima tem de ficar sobre o apoio.`,
      }),
      exm(r`Mostre que $\vec P_{total}=M\vec v_{CM}$.`, r`Derive $M\vec r_{CM}=\sum m_i\vec r_i$.`, [r`$M\vec r_{CM}=\sum m_i\vec r_i$.`, r`Derivando no tempo: $M\vec v_{CM}=\sum m_i\vec v_i=\vec P$.`], r`$\vec P=M\vec v_{CM}$`, {
        takeaway: r`Momento conservado $\iff$ CM com velocidade constante.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1MomentoInercia: Lesson = {
  slug: "momento-de-inercia",
  title: "Momento de Inércia",
  summary: "Energia cinética de rotação, momento de inércia de corpos comuns, eixos paralelos e rolamento.",
  goals: [
    "Calcular momentos de inércia de sistemas e corpos",
    "Aplicar o teorema dos eixos paralelos",
    "Usar energia de rotação e rolamento sem deslizar",
  ],
  sections: [
    {
      id: "ideia",
      title: "Momento de inércia: a \"massa\" da rotação",
      blocks: [
        {
          type: "text",
          text: r`Na translação, a massa mede a resistência a mudar a velocidade. Na rotação, o papel é do **momento de inércia** $I$, que mede a resistência a mudar a **velocidade angular**. E aqui não basta saber quanta massa há: importa **onde** ela está. Massa longe do eixo pesa muito mais.`,
        },
        {
          type: "text",
          text: r`Experimente: girar um bastão segurando pelo meio é fácil; segurando pela ponta, bem mais difícil. Mesma massa, eixos diferentes, $I$ diferentes. Por isso equilibristas usam varas longas: o $I$ grande deixa a rotação lenta, e dá tempo de corrigir.`,
        },
        {
          type: "formula",
          title: "Definição e energia",
          text: r`$$I=\sum m_ir_i^2=\int r^2dm,\qquad K_{rot}=\tfrac12I\omega^2$$ $r$ é a distância ao **eixo** de rotação (não à origem). Compare com $K=\frac12mv^2$: $I$ faz o papel de $m$, $\omega$ o de $v$.`,
        },
      ],
    },
    {
      id: "tabela",
      title: "Os momentos de inércia que caem em prova",
      blocks: [
        {
          type: "list",
          items: [
            r`**Anel ou casca cilíndrica** (eixo central): $MR^2$. Toda a massa na borda: o maior possível para dado $M$ e $R$.`,
            r`**Disco ou cilindro maciço:** $\frac12MR^2$.`,
            r`**Esfera maciça:** $\frac25MR^2$. **Casca esférica:** $\frac23MR^2$.`,
            r`**Barra** pelo centro: $\frac1{12}ML^2$; pela ponta: $\frac13ML^2$.`,
          ],
        },
        {
          type: "text",
          text: r`**Como lembrar:** quanto mais massa perto do eixo, menor o número na frente. A esfera maciça tem muita massa perto do centro ($\frac25$); o anel tem tudo na borda ($1$).`,
        },
        {
          type: "formula",
          title: "Teorema dos eixos paralelos",
          text: r`$$I=I_{CM}+Md^2$$ Vale só a partir do eixo que passa pelo **CM**, para um eixo paralelo a ele, a uma distância $d$. Ex.: barra pela ponta: $\frac1{12}ML^2+M\left(\frac L2\right)^2=\frac13ML^2$.`,
        },
        {
          type: "warning",
          text: r`O eixo pelo CM é sempre o de **menor** $I$ entre os eixos paralelos. Se a sua conta deu $I$ menor num eixo fora do CM, algo está errado (provavelmente usou $-Md^2$ ou partiu de um eixo que não passa no CM).`,
        },
      ],
    },
    {
      id: "rolamento",
      title: "Rolar sem deslizar: translação e rotação juntas",
      blocks: [
        {
          type: "formula",
          title: "Rolamento",
          text: r`$$v_{CM}=\omega R,\qquad K=\tfrac12Mv_{CM}^2+\tfrac12I_{CM}\omega^2$$`,
        },
        {
          type: "text",
          text: r`Um corpo que rola tem **duas** energias cinéticas: a do CM andando e a do giro em torno dele. Numa rampa, a energia potencial se divide entre as duas. Quem tem $I$ maior "gasta" mais em girar e sobra menos para andar: chega mais devagar.`,
        },
        {
          type: "example",
          statement: r`Esfera maciça desce rolando sem deslizar uma rampa de altura $h$. Velocidade no fim?`,
          steps: [
            r`**Energia:** $Mgh=\frac12Mv^2+\frac12I\omega^2$.`,
            r`**Rolamento:** $\omega=\frac vR$ e $I=\frac25MR^2$: $\frac12\cdot\frac25MR^2\cdot\frac{v^2}{R^2}=\frac15Mv^2$.`,
            r`$Mgh=\frac12Mv^2+\frac15Mv^2=\frac7{10}Mv^2\Rightarrow v=\sqrt{\frac{10}{7}gh}$, menor que $\sqrt{2gh}$ (deslizando sem atrito).`,
          ],
          answer: r`$v=\sqrt{\frac{10}{7}gh}$`,
        },
        {
          type: "warning",
          text: r`**Rolar sem deslizar não gasta energia com atrito.** O atrito estático age no ponto de contato, que está parado: não realiza trabalho. Por isso dá para usar conservação de energia mesmo com atrito.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Duas massas de $1$ kg a $0{,}5$ m de um eixo. Momento de inércia?`, r`$I=\sum mr^2$.`, [r`$I=1\cdot0{,}5^2+1\cdot0{,}5^2=0{,}5$ kg·m².`], r`$0{,}5$ kg·m²`, {
        takeaway: r`Partículas: some $mr^2$ de cada uma.`,
      }),
      exm(r`Disco de $2$ kg e raio $0{,}3$ m. $I$ pelo eixo central?`, r`$I=\frac12MR^2$.`, [r`$I=\frac12\cdot2\cdot0{,}09=0{,}09$ kg·m².`], r`$0{,}09$ kg·m²`, {
        takeaway: r`Disco: $\frac12MR^2$.`,
      }),
      exm(r`$I=2$ kg·m² girando a $3$ rad/s. Energia de rotação?`, r`$K=\frac12I\omega^2$.`, [r`$K=\frac12\cdot2\cdot9=9$ J.`], r`$9$ J`, {
        takeaway: r`$K_{rot}=\frac12I\omega^2$, com $\omega$ em rad/s.`,
      }),
      exm(r`Anel e disco de mesma massa e raio: qual tem maior $I$?`, r`Onde está a massa em cada um?`, [r`No anel, toda a massa está a distância $R$: $I=MR^2$.`, r`No disco, parte está perto do centro: $I=\frac12MR^2$.`], r`O anel`, {
        takeaway: r`Massa longe do eixo $\Rightarrow I$ maior.`,
      }),
      exm(r`Barra de $3$ kg e $2$ m pela ponta.`, r`$I=\frac13ML^2$.`, [r`$I=\frac13\cdot3\cdot4=4$ kg·m².`], r`$4$ kg·m²`, {
        takeaway: r`Barra pela ponta: $\frac13ML^2$ (pelo centro, $\frac1{12}$).`,
      }),
    ],
    [
      exm(r`Barra de $1$ m e $1{,}2$ kg pelo centro.`, r`$I=\frac1{12}ML^2$.`, [r`$I=\frac{1{,}2\cdot1}{12}=0{,}1$ kg·m².`], r`$0{,}1$ kg·m²`, {
        takeaway: r`Mesma barra: pelo centro é $4$ vezes menor que pela ponta.`,
      }),
      exm(r`Use eixos paralelos para achar $I$ de uma barra pela ponta a partir do centro.`, r`$d=L/2$.`, [r`$I=I_{CM}+Md^2=\frac1{12}ML^2+M\frac{L^2}{4}=\frac{1+3}{12}ML^2=\frac13ML^2$.`], r`$\frac13ML^2$`, {
        takeaway: r`Eixos paralelos: sempre a partir do CM, sempre somando.`,
      }),
      exm(r`Esfera de $5$ kg e raio $0{,}2$ m. $I$?`, r`$I=\frac25MR^2$.`, [r`$I=0{,}4\cdot5\cdot0{,}04=0{,}08$ kg·m².`], r`$0{,}08$ kg·m²`, {
        takeaway: r`Esfera maciça: $\frac25MR^2$.`,
      }),
      exm(r`Cilindro maciço de $2$ kg rola a $3$ m/s. Energia cinética total?`, r`$K=\frac12Mv^2+\frac12I\omega^2$, com $I=\frac12MR^2$ e $\omega=v/R$.`, [r`Rotação: $\frac12\cdot\frac12MR^2\cdot\frac{v^2}{R^2}=\frac14Mv^2$.`, r`Total: $\frac34Mv^2=\frac34\cdot2\cdot9=13{,}5$ J.`], r`$13{,}5$ J`, {
        pitfalls: [r`Calcular só $\frac12Mv^2=9$ J, esquecendo o giro.`],
        takeaway: r`Rolando: some a cinética de translação e a de rotação.`,
      }),
      exm(r`Disco de $I=0{,}5$ kg·m² passa de $0$ a $10$ rad/s. Trabalho?`, r`Teorema trabalho-energia na rotação.`, [r`$W=\Delta K=\frac12\cdot0{,}5\cdot100=25$ J.`], r`$25$ J`, {
        takeaway: r`Trabalho na rotação $=\Delta\left(\frac12I\omega^2\right)$.`,
      }),
    ],
    [
      exm(r`Corrida de anel, disco e esfera rolando a mesma rampa. Ordem de chegada?`, r`$v^2=\frac{2gh}{1+I/MR^2}$: menor $I/MR^2$, mais rápido.`, [r`$Mgh=\frac12Mv^2\left(1+\frac{I}{MR^2}\right)$.`, r`$\frac{I}{MR^2}$: esfera $0{,}4$, disco $0{,}5$, anel $1$.`, r`A massa e o raio não importam, só a forma.`], r`Esfera, disco, anel`, {
        takeaway: r`Rolando: vence quem tem massa mais concentrada perto do eixo.`,
      }),
      exm(r`Velocidade de um anel que rola sem deslizar de uma altura de $1{,}8$ m ($g=10$).`, r`Anel: $\frac{I}{MR^2}=1$, então metade da energia vai para o giro.`, [r`$Mgh=\frac12Mv^2+\frac12Mv^2=Mv^2$.`, r`$v=\sqrt{gh}=\sqrt{18}\approx4{,}24$ m/s.`], r`$\approx4{,}24$ m/s`, {
        takeaway: r`Anel rolando: $v=\sqrt{gh}$.`,
      }),
      exm(r`Disco de raio $R$: $I$ por um eixo perpendicular que passa na borda.`, r`Eixos paralelos com $d=R$.`, [r`$I=\frac12MR^2+MR^2=\frac32MR^2$.`], r`$\frac32MR^2$`, {
        takeaway: r`Útil para rolamento: o ponto de contato é um eixo na borda.`,
      }),
      exm(r`Cilindro maciço rolando: que fração da energia é de rotação?`, r`$K_{rot}=\frac14Mv^2$; $K_{total}=\frac34Mv^2$.`, [r`$\frac{\frac14Mv^2}{\frac34Mv^2}=\frac13$.`], r`$1/3$`, {
        takeaway: r`Fração de rotação: $\frac{I/MR^2}{1+I/MR^2}$.`,
      }),
      exm(r`Volante (disco) de $100$ kg e raio $0{,}5$ m a $3000$ rpm. Energia armazenada?`, r`Converta rpm para rad/s.`, [r`$I=\frac12\cdot100\cdot0{,}25=12{,}5$ kg·m².`, r`$\omega=\frac{2\pi\cdot3000}{60}\approx314$ rad/s.`, r`$K=\frac12\cdot12{,}5\cdot314^2\approx617$ kJ.`], r`$\approx617$ kJ`, {
        pitfalls: [r`Usar $3000$ direto: $\omega$ precisa estar em rad/s.`],
        takeaway: r`Volantes guardam energia em $\omega^2$: girar rápido compensa.`,
      }),
    ],
    [
      exm(r`Deduza $I=\frac12MR^2$ para um disco.`, r`Anéis de raio $r$: $dm=\frac{M}{\pi R^2}2\pi r\,dr$.`, [r`Anel fino de raio $r$ e largura $dr$: $dm=\frac{2M}{R^2}r\,dr$, e contribui $r^2dm$.`, r`$I=\int_0^R\frac{2M}{R^2}r^3dr=\frac{2M}{R^2}\cdot\frac{R^4}{4}=\frac12MR^2$.`], r`$\frac12MR^2$`, {
        takeaway: r`Integre em "cascas" que estão todas à mesma distância do eixo.`,
      }),
      exm(r`Deduza $I=\frac25MR^2$ para a esfera maciça.`, r`Discos: $dI=\frac12(dm)\rho^2$ com $\rho^2=R^2-z^2$.`, [r`Disco na altura $z$: raio $\rho=\sqrt{R^2-z^2}$, massa $dm=\frac{3M}{4\pi R^3}\pi(R^2-z^2)dz$.`, r`$I=\int_{-R}^R\frac12\rho^2dm=\frac{3M}{8R^3}\int_{-R}^R(R^2-z^2)^2dz=\frac{3M}{8R^3}\cdot\frac{16R^5}{15}=\frac25MR^2$.`], r`$\frac25MR^2$`, {
        takeaway: r`Corpos complicados: fatie em peças cujo $I$ você já conhece.`,
      }),
      exm(r`Teorema dos eixos perpendiculares: ache $I$ de um disco por um diâmetro.`, r`Para placa plana: $I_z=I_x+I_y$.`, [r`Por simetria, $I_x=I_y$. Logo $I_z=2I_x$.`, r`$\frac12MR^2=2I_x\Rightarrow I_x=\frac14MR^2$.`], r`$\frac14MR^2$`, {
        takeaway: r`Eixos perpendiculares só valem para corpos planos.`,
      }),
      exm(r`Bola rolando sem deslizar entra num loop de raio $R$ ($r\ll R$). Altura mínima de partida?`, r`No topo, $v^2=gR$; a energia cinética rolando é $\frac7{10}Mv^2$.`, [r`Topo: $v^2=gR$.`, r`Energia: $Mgh=Mg\,2R+\frac7{10}MgR$.`, r`$h=2R+0{,}7R=2{,}7R$.`], r`$h=2{,}7R$`, {
        takeaway: r`Rolando, precisa de mais altura que deslizando ($2{,}5R$): parte da energia fica no giro.`,
      }),
      exm(r`Ioiô (disco de raio $R$, fio enrolado) cai com o fio preso. Velocidade após descer $h$?`, r`O fio desenrola sem deslizar: $v=\omega R$.`, [r`$Mgh=\frac12Mv^2+\frac12\cdot\frac12MR^2\cdot\frac{v^2}{R^2}=\frac34Mv^2$.`, r`$v=\sqrt{\frac43gh}$.`], r`$v=\sqrt{\frac43gh}$`, {
        takeaway: r`Ioiô é como um disco rolando num "chão" vertical (o fio).`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1Torque: Lesson = {
  slug: "torque",
  title: "Torque",
  summary: "Torque como produto vetorial, segunda lei para rotação, equilíbrio de corpos rígidos e rolamento com forças.",
  goals: [
    "Calcular torques e o braço de alavanca",
    "Aplicar a segunda lei da rotação",
    "Resolver problemas de equilíbrio estático",
    "Combinar translação e rotação (polias com massa, rolamento)",
  ],
  sections: [
    {
      id: "torque",
      title: "Torque: a \"força\" que faz girar",
      blocks: [
        {
          type: "text",
          text: r`Para abrir uma porta, não basta força: importa **onde** e **em que direção** você empurra. Perto da dobradiça, é difícil; na maçaneta, fácil. Empurrar na direção da dobradiça não abre nunca. O **torque** combina essas três coisas.`,
        },
        {
          type: "formula",
          title: "Torque",
          text: r`$$\vec\tau=\vec r\times\vec F,\qquad \tau=rF\sin\phi=F\,d_\perp$$ $d_\perp$ é o **braço de alavanca**: a distância do eixo até a **linha de ação** da força.`,
        },
        {
          type: "list",
          items: [
            r`**Duas formas de calcular:** (1) a componente da força perpendicular ao braço vezes $r$; ou (2) a força inteira vezes o braço de alavanca $d_\perp$. Dão o mesmo.`,
            r`**Força apontando para o eixo** (ou para longe dele): $\phi=0$, torque zero.`,
            r`**Sinal:** escolha um sentido positivo (anti-horário, por exemplo) e mantenha.`,
          ],
        },
        {
          type: "formula",
          title: "2ª lei da rotação",
          text: r`$$\sum\tau=I\alpha$$ O análogo de $\sum F=ma$: torque faz a velocidade angular mudar, e $I$ resiste.`,
        },
      ],
    },
    {
      id: "equilibrio",
      title: "Equilíbrio de corpo rígido",
      blocks: [
        {
          type: "formula",
          title: "Duas condições",
          text: r`$$\sum\vec F=\vec0\quad\text{(não translada)},\qquad \sum\vec\tau=\vec0\quad\text{(não gira)}$$`,
        },
        {
          type: "text",
          text: r`**O truque mais útil:** em equilíbrio, a soma dos torques é zero em relação a **qualquer** ponto. Escolha como eixo o ponto onde atuam forças que você **não** conhece (um pino, um apoio): elas têm braço zero e somem da equação. Assim você resolve uma incógnita por vez.`,
        },
        {
          type: "warning",
          text: r`**Peso de corpo extenso:** coloque o peso inteiro no **centro de massa**. Uma viga homogênea tem o peso aplicado no meio dela.`,
        },
      ],
    },
    {
      id: "rotacao-translacao",
      title: "Quando gira e anda ao mesmo tempo",
      blocks: [
        {
          type: "text",
          text: r`Polias com massa e corpos rolando exigem **duas equações** por corpo: $\sum F=ma$ para a translação e $\sum\tau=I\alpha$ para a rotação, ligadas por um vínculo ($a=\alpha R$ se o fio não escorrega ou o corpo rola sem deslizar).`,
        },
        {
          type: "warning",
          text: r`**Polia com massa: a tração não é igual dos dois lados.** A diferença de trações é justamente o que faz a polia girar: $(T_1-T_2)R=I\alpha$. Só numa polia sem massa as trações são iguais.`,
        },
        {
          type: "formula",
          title: "Trabalho e potência na rotação",
          text: r`$$W=\int\tau\,d\theta,\qquad P=\tau\omega$$`,
        },
        {
          type: "example",
          statement: r`Polia (disco de $2$ kg, raio $0{,}1$ m) com um bloco de $1$ kg pendurado no fio enrolado ($g=10$). Aceleração do bloco?`,
          steps: [
            r`**Bloco** (translação): $mg-T=ma\Rightarrow10-T=a$.`,
            r`**Polia** (rotação): $TR=I\alpha=\frac12MR^2\cdot\frac aR\Rightarrow T=\frac M2a=a$.`,
            r`**Juntando:** $10-a=a\Rightarrow a=5$ m/s² e $T=5$ N. Sem a polia girando, seria $10$ m/s².`,
          ],
          answer: r`$a=5$ m/s² ($T=5$ N)`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Força de $20$ N perpendicular a uma chave de $0{,}3$ m. Torque?`, r`Perpendicular: $\tau=rF$.`, [r`$\tau=0{,}3\cdot20=6$ N·m.`], r`$6$ N·m`, {
        takeaway: r`Força perpendicular ao braço: $\tau=rF$.`,
      }),
      exm(r`Mesma força a $30°$ com a chave.`, r`Só a componente perpendicular gira: $\tau=rF\sin\phi$.`, [r`$\tau=0{,}3\cdot20\cdot\sin30°=3$ N·m.`], r`$3$ N·m`, {
        takeaway: r`Inclinar a força reduz o torque.`,
      }),
      exm(r`Torque de $10$ N·m num disco de $I=2$ kg·m². Aceleração angular?`, r`$\alpha=\tau/I$.`, [r`$\alpha=\frac{10}{2}=5$ rad/s².`], r`$5$ rad/s²`, {
        takeaway: r`$\sum\tau=I\alpha$, o "$F=ma$" da rotação.`,
      }),
      exm(r`Gangorra: $30$ kg a $2$ m do apoio. Onde sentar $40$ kg para equilibrar?`, r`Torques iguais em relação ao apoio.`, [r`$30g\cdot2=40g\cdot d\Rightarrow d=1{,}5$ m.`], r`$1{,}5$ m do outro lado`, {
        takeaway: r`Gangorra: mais pesado, mais perto do apoio.`,
      }),
      exm(r`Por que maçanetas ficam longe das dobradiças?`, r`Pense em $\tau=Fd$.`, [r`Para o mesmo torque necessário, um braço maior exige menos força.`], r`Para ter maior braço de alavanca`, {
        takeaway: r`Alavanca: troca força por distância.`,
      }),
    ],
    [
      exm(r`Viga de $4$ m e $20$ kg apoiada nas pontas com $30$ kg a $1$ m da ponta A ($g=10$). Reações?`, r`Torques em A: $R_A$ some.`, [r`Peso da viga ($200$ N) no meio, a $2$ m de A; carga ($300$ N) a $1$ m de A.`, r`Torques em A: $R_B\cdot4=200\cdot2+300\cdot1=700\Rightarrow R_B=175$ N.`, r`Forças: $R_A+R_B=500\Rightarrow R_A=325$ N.`], r`$R_A=325$ N e $R_B=175$ N`, {
        takeaway: r`Uma incógnita por vez: torques no ponto da outra incógnita.`,
      }),
      exm(r`Motor com $50$ N·m a $100$ rad/s. Potência?`, r`$P=\tau\omega$.`, [r`$P=50\cdot100=5000$ W.`], r`$5$ kW`, {
        takeaway: r`$P=\tau\omega$ é o $P=Fv$ da rotação.`,
      }),
      exm(r`Disco de $I=0{,}5$ kg·m² a $20$ rad/s freado por $2$ N·m. Tempo até parar?`, r`$\alpha=\tau/I$; depois cinemática angular.`, [r`$\alpha=\frac{2}{0{,}5}=4$ rad/s² (freando).`, r`$t=\frac{20}{4}=5$ s.`], r`$5$ s`, {
        takeaway: r`Dinâmica dá $\alpha$; o resto é MCUV.`,
      }),
      exm(r`$\vec r=2\hat i$ m e $\vec F=3\hat j$ N. Torque?`, r`$\vec\tau=\vec r\times\vec F$.`, [r`$\vec\tau=2\cdot3\,(\hat i\times\hat j)=6\hat k$ N·m: gira no sentido anti-horário visto de cima.`], r`$6\hat k$ N·m`, {
        takeaway: r`O torque aponta no eixo de rotação (mão direita).`,
      }),
      exm(r`Barra de $1$ m presa por uma ponta, solta na horizontal. Aceleração angular inicial ($g=10$)?`, r`Peso no centro: $\tau=mg\frac L2$; $I=\frac13mL^2$.`, [r`$mg\frac L2=\frac13mL^2\alpha$.`, r`$\alpha=\frac{3g}{2L}=15$ rad/s².`], r`$15$ rad/s²`, {
        takeaway: r`Corpo extenso preso: torque do peso no CM, $I$ em relação ao pino.`,
      }),
    ],
    [
      exm(r`Escada de $5$ m e $20$ kg apoiada numa parede lisa, base a $3$ m da parede. Atrito no chão para equilíbrio ($g=10$)?`, r`Torques na base: somem normal e atrito do chão.`, [r`Topo a $4$ m de altura (Pitágoras). Parede lisa: só normal horizontal $N_p$.`, r`Torques na base: $N_p\cdot4=200\cdot1{,}5$ (peso no meio, a $1{,}5$ m na horizontal) $\Rightarrow N_p=75$ N.`, r`Horizontal: atrito $=N_p=75$ N.`], r`$75$ N`, {
        pitfalls: [r`Usar o comprimento da escada como braço, em vez das distâncias perpendiculares.`],
        takeaway: r`Braço de alavanca: distância **perpendicular** à linha de ação.`,
      }),
      exm(r`Atwood com polia de disco de $2$ kg; massas de $3$ e $5$ kg ($g=10$). Aceleração?`, r`$a=\frac{(m_2-m_1)g}{m_1+m_2+M/2}$.`, [r`Blocos: $50-T_2=5a$ e $T_1-30=3a$. Polia: $(T_2-T_1)R=\frac12MR^2\frac aR\Rightarrow T_2-T_1=a$.`, r`Somando tudo: $20=(5+3+1)a\Rightarrow a\approx2{,}22$ m/s².`], r`$\approx2{,}22$ m/s²`, {
        takeaway: r`Polia de disco "soma" metade da massa dela à inércia do sistema.`,
      }),
      exm(r`Cilindro maciço rolando sem deslizar num plano de $30°$ ($g=10$). Aceleração?`, r`$a=\frac{g\sin\theta}{1+I/MR^2}$.`, [r`$Mg\sin\theta-f=Ma$ e $fR=\frac12MR^2\frac aR\Rightarrow f=\frac12Ma$.`, r`$g\sin\theta=\frac32a\Rightarrow a=\frac{5}{1{,}5}\approx3{,}33$ m/s².`], r`$\approx3{,}33$ m/s²`, {
        takeaway: r`É o atrito que faz o corpo girar; ele freia a translação.`,
      }),
      exm(r`Mesmo cilindro: atrito mínimo $\mu$ para não deslizar.`, r`$f=\frac13mg\sin\theta\le\mu mg\cos\theta$.`, [r`$f=\frac12Ma=\frac12M\cdot\frac23g\sin\theta=\frac13Mg\sin\theta$.`, r`$\frac13Mg\sin\theta\le\mu Mg\cos\theta\Rightarrow\mu\ge\frac{\tan30°}{3}\approx0{,}19$.`], r`$\mu\ge0{,}19$`, {
        takeaway: r`Atrito estático necessário $\le\mu N$.`,
      }),
      exm(r`Placa de $10$ kg pendurada por uma haste horizontal de $2$ m (massa desprezível) presa na parede por pino e sustentada por um cabo a $30°$ na ponta. Tração no cabo ($g=10$, placa na ponta)?`, r`Torques no pino: as forças do pino somem.`, [r`Componente vertical do cabo: $T\sin30°$, a $2$ m do pino.`, r`$T\sin30°\cdot2=100\cdot2\Rightarrow T=200$ N.`], r`$200$ N`, {
        takeaway: r`Cabo pouco inclinado precisa de muita tração.`,
      }),
    ],
    [
      exm(r`Bola de boliche lançada deslizando a $v_0$ sem girar, com atrito $\mu$. Velocidade quando passa a rolar sem deslizar?`, r`Atrito freia a translação e acelera o giro: $v=v_0-\mu gt$, $\omega R=\frac52\mu gt$.`, [r`Translação: $a=-\mu g\Rightarrow v=v_0-\mu gt$.`, r`Rotação: $\mu MgR=\frac25MR^2\alpha\Rightarrow\omega R=\frac52\mu gt$.`, r`Rola quando $v=\omega R$: $v_0=\frac72\mu gt$, e então $v=\frac57v_0$.`], r`$v=\frac57v_0$`, {
        takeaway: r`Deslizando, o atrito trabalha até $v=\omega R$; daí em diante, rola.`,
      }),
      exm(r`Em que altura se deve dar uma tacada horizontal numa bola de bilhar para ela rolar sem deslizar desde o início?`, r`$F=Ma$ e $F(h-R)=\frac25MR^2\frac aR$.`, [r`Sem atrito necessário: $F=Ma$ e o torque da tacada dá exatamente $\alpha=a/R$.`, r`$F(h-R)=\frac25MR\,a=\frac25RF\Rightarrow h-R=\frac25R$.`], r`$h=\frac75R$ acima da mesa`, {
        takeaway: r`Acima desse ponto, a bola sai com "efeito para frente"; abaixo, "para trás".`,
      }),
      exm(r`Carretel puxado pelo fio horizontal saindo por baixo do eixo interno (raio $r$), raio externo $R$, rolando sem deslizar. Para que lado anda?`, r`Calcule o torque em relação ao ponto de contato com o chão.`, [r`O ponto de contato é o eixo instantâneo de rotação.`, r`A força passa a $R-r>0$ acima do contato e aponta para a frente: torque que faz o carretel rolar para a frente.`], r`Para o lado em que é puxado`, {
        takeaway: r`Rolamento: o ponto de contato é um ótimo eixo para torques.`,
      }),
      exm(r`Barra de $L$ em pé, apoiada sem atrito, cai. Velocidade da ponta de cima ao chegar ao chão se a base fosse presa por pino?`, r`Energia: CM desce $\frac L2$; $I=\frac13mL^2$.`, [r`$mg\frac L2=\frac12\cdot\frac13mL^2\omega^2\Rightarrow\omega=\sqrt{3g/L}$.`, r`Ponta: $v=\omega L=\sqrt{3gL}$, maior que $\sqrt{2gL}$ de uma queda livre de $L$!`], r`$v=\sqrt{3gL}$`, {
        takeaway: r`Pontos longe do eixo podem cair mais rápido que em queda livre.`,
      }),
      exm(r`Caixa alta ($h$ de altura, base $b$) num caminhão que freia. Que desaceleração a tomba (sem deslizar)?`, r`No referencial do caminhão, a "força de inércia" $ma$ age no CM, para a frente.`, [r`Tomba em torno da aresta da frente. Torques nessa aresta: $ma\cdot\frac h2$ (tomba) contra $mg\cdot\frac b2$ (segura).`, r`Limite: $ma\frac h2=mg\frac b2\Rightarrow a=g\frac bh$.`], r`$a=g\,b/h$`, {
        takeaway: r`Corpos altos e estreitos tombam com menos aceleração.`,
      }),
    ],
  ],
  moreTopics: [],
};

export const f1MomentoAngular: Lesson = {
  slug: "momento-angular",
  title: "Momento Angular",
  summary: "Momento angular de partículas e corpos, conservação, patinadora, colisões com rotação e precessão.",
  goals: [
    "Calcular o momento angular de partículas e corpos rígidos",
    "Aplicar a conservação do momento angular",
    "Resolver colisões que envolvem rotação",
    "Entender a precessão do pião",
  ],
  sections: [
    {
      id: "definicao",
      title: "Momento angular: o momento da rotação",
      blocks: [
        {
          type: "text",
          text: r`Assim como o momento linear $\vec p$ mede a "quantidade de movimento" de translação, o **momento angular** $\vec L$ mede a "quantidade de rotação". E, assim como força muda $\vec p$, **torque** muda $\vec L$.`,
        },
        {
          type: "formula",
          title: "Definições",
          text: r`$$\vec L=\vec r\times\vec p\ \text{(partícula)},\qquad L=I\omega\ \text{(corpo rígido, eixo fixo)},\qquad \sum\vec\tau_{ext}=\frac{d\vec L}{dt}$$`,
        },
        {
          type: "text",
          text: r`**Partícula em linha reta também tem $L$!** Em relação a um ponto fora da reta, $L=mvd_\perp$, onde $d_\perp$ é a distância do ponto à reta. Isso é o que permite conservar $L$ quando uma bala atinge uma barra que gira.`,
        },
      ],
    },
    {
      id: "conservacao",
      title: "Conservação: a patinadora",
      blocks: [
        {
          type: "formula",
          title: "Conservação do momento angular",
          text: r`$$\sum\vec\tau_{ext}=\vec0\ \Rightarrow\ \vec L=\text{constante},\qquad I_1\omega_1=I_2\omega_2$$`,
        },
        {
          type: "text",
          text: r`A patinadora gira com os braços abertos. Ao fechá-los, aproxima massa do eixo e $I$ diminui. Como nenhum torque externo age, $L=I\omega$ fica igual: $\omega$ **aumenta**. Mergulhadores, gatos caindo e estrelas colapsando fazem a mesma coisa.`,
        },
        {
          type: "warning",
          text: r`**Dúvida clássica:** "se $L$ se conserva, a energia de rotação também?" **Não.** $K=\frac{L^2}{2I}$: com $L$ fixo e $I$ menor, $K$ **aumenta**. A energia extra vem do trabalho dos músculos puxando os braços. Ao contrário, quando dois discos grudam girando, $L$ se conserva mas energia se perde (como num choque inelástico).`,
        },
        {
          type: "list",
          items: [
            r`**Colisões com rotação:** num choque rápido, o pino exerce força mas, tomando o eixo **no pino**, essa força não faz torque. Conserve $L$ em relação ao pino.`,
            r`**Órbitas:** a gravidade aponta para o Sol, torque zero: $L=mvr$ conservado. Perto do Sol, o planeta anda mais rápido (2ª lei de Kepler).`,
          ],
        },
        {
          type: "example",
          statement: r`Plataforma ($I=200$ kg·m²) gira a $1$ rad/s com uma pessoa de $50$ kg na borda ($R=2$ m). Ela anda até o centro. Nova velocidade angular?`,
          steps: [
            r`**Antes:** $I_i=200+50\cdot2^2=400$ kg·m² (pessoa como partícula na borda).`,
            r`**Depois:** pessoa no centro, $r=0$: $I_f=200$ kg·m².`,
            r`$400\cdot1=200\,\omega\Rightarrow\omega=2$ rad/s.`,
          ],
          answer: r`$2$ rad/s`,
        },
      ],
    },
    {
      id: "precessao",
      title: "Precessão: por que o pião não cai",
      blocks: [
        {
          type: "text",
          text: r`Num pião inclinado girando rápido, o peso faz um torque **horizontal**, perpendicular a $\vec L$. Como $d\vec L=\vec\tau\,dt$, esse torque não diminui $\vec L$: só o **desvia** para o lado. Resultado: em vez de cair, o eixo do pião gira lentamente em círculo.`,
        },
        {
          type: "formula",
          title: "Velocidade de precessão",
          text: r`$$\Omega=\frac{Mgr}{I\omega}$$ $r$ é a distância da ponta ao CM. Quanto mais rápido o pião gira, mais lenta a precessão.`,
        },
      ],
    },
  ],
  exercises: [
    [
      exm(r`Disco de $I=3$ kg·m² a $4$ rad/s. Momento angular?`, r`$L=I\omega$.`, [r`$L=3\cdot4=12$ kg·m²/s.`], r`$12$ kg·m²/s`, {
        takeaway: r`Corpo rígido: $L=I\omega$.`,
      }),
      exm(r`Partícula de $2$ kg a $3$ m/s passando a $4$ m (distância perpendicular) de um ponto. $L$?`, r`$L=mvd_\perp$.`, [r`$L=2\cdot3\cdot4=24$ kg·m²/s.`], r`$24$ kg·m²/s`, {
        takeaway: r`Partícula em reta: $L=mv\times$ distância da reta ao ponto.`,
      }),
      exm(r`Patinadora reduz $I$ pela metade. O que acontece com $\omega$?`, r`$L=I\omega$ constante.`, [r`$I\omega=\frac I2\omega'\Rightarrow\omega'=2\omega$.`], r`Dobra`, {
        takeaway: r`Sem torque externo: $I$ e $\omega$ inversamente proporcionais.`,
      }),
      exm(r`O momento angular se conserva quando...`, r`$\frac{d\vec L}{dt}=\sum\vec\tau_{ext}$.`, [r`Se o torque externo resultante é zero, $\frac{d\vec L}{dt}=0$.`], r`O torque externo é nulo`, {
        takeaway: r`Paralelo exato com o momento linear (força externa nula).`,
      }),
      exm(r`Unidade de momento angular.`, r`$I\omega$: kg·m² $\times$ 1/s.`, [r`kg·m²/s, que é o mesmo que J·s.`], r`kg·m²/s`, {
        takeaway: r`kg·m²/s $=$ J·s (a unidade da constante de Planck).`,
      }),
    ],
    [
      exm(r`Patinadora com $I=4$ kg·m² a $2$ rev/s fecha os braços para $I=1{,}6$. Nova rotação?`, r`$I_1\omega_1=I_2\omega_2$ (pode usar rev/s dos dois lados).`, [r`$4\cdot2=1{,}6\,\omega_2\Rightarrow\omega_2=5$ rev/s.`], r`$5$ rev/s`, {
        takeaway: r`Na conservação, qualquer unidade de $\omega$ serve, se for a mesma dos dois lados.`,
      }),
      exm(r`Razão entre energias final e inicial no exercício anterior.`, r`$K=\frac{L^2}{2I}$ com $L$ fixo.`, [r`$\frac{K_f}{K_i}=\frac{I_i}{I_f}=\frac{4}{1{,}6}=2{,}5$.`], r`$2{,}5$ vezes maior`, {
        pitfalls: [r`Achar que a energia também se conserva.`],
        takeaway: r`$L$ constante e $I$ menor: energia de rotação maior (vem dos músculos).`,
      }),
      exm(r`Disco de $I=2$ a $10$ rad/s cai sobre outro igual parado; giram juntos. $\omega$ final?`, r`Conservação de $L$, como um choque inelástico.`, [r`$2\cdot10=(2+2)\omega\Rightarrow\omega=5$ rad/s.`, r`(A energia cai pela metade: o atrito entre os discos dissipou.)`], r`$5$ rad/s`, {
        takeaway: r`"Grudam girando" é o choque totalmente inelástico da rotação.`,
      }),
      exm(r`Torque de $4$ N·m por $3$ s. Variação de $L$?`, r`$\Delta L=\tau\Delta t$ (impulso angular).`, [r`$\Delta L=4\cdot3=12$ kg·m²/s.`], r`$12$ kg·m²/s`, {
        takeaway: r`Impulso angular: $\tau\Delta t=\Delta L$.`,
      }),
      exm(r`Planeta em órbita elíptica é mais rápido perto ou longe do Sol?`, r`A gravidade aponta para o Sol: torque zero, $L=mvr_\perp$ constante.`, [r`Com $L$ constante, $r$ menor exige $v$ maior.`], r`Mais rápido perto (2ª lei de Kepler)`, {
        takeaway: r`Força central $\Rightarrow L$ conservado.`,
      }),
    ],
    [
      exm(r`Bala de $10$ g a $300$ m/s se aloja na ponta de uma barra de $1$ m e $3$ kg presa pelo centro, perpendicular. $\omega$ final?`, r`Conserve $L$ em relação ao pino; a bala tem $L=mvr$.`, [r`Antes: $L=0{,}01\cdot300\cdot0{,}5=1{,}5$ kg·m²/s.`, r`Depois: $I=\frac1{12}\cdot3\cdot1^2+0{,}01\cdot0{,}5^2=0{,}2525$ kg·m².`, r`$\omega=\frac{1{,}5}{0{,}2525}\approx5{,}94$ rad/s.`], r`$\approx5{,}94$ rad/s`, {
        pitfalls: [r`Conservar o momento linear: o pino faz força externa durante o choque.`],
        takeaway: r`Choque com corpo preso num pino: conserve $L$ em relação ao pino.`,
      }),
      exm(r`Pessoa de $60$ kg corre a $3$ m/s tangente e pula na borda de um carrossel parado ($I=500$, $R=2$ m). $\omega$?`, r`$mvR=(I+mR^2)\omega$.`, [r`Antes: $L=60\cdot3\cdot2=360$ kg·m²/s.`, r`Depois: $I_{total}=500+60\cdot4=740$ kg·m².`, r`$\omega=\frac{360}{740}\approx0{,}49$ rad/s.`], r`$\approx0{,}49$ rad/s`, {
        takeaway: r`Pessoa na borda conta como partícula: $mR^2$.`,
      }),
      exm(r`Estrela de raio $7\times10^5$ km e período de $30$ dias colapsa em estrela de nêutrons de $10$ km. Novo período?`, r`$I\propto R^2$, $L$ constante: $T\propto R^2$.`, [r`$I\omega$ constante e $\omega=\frac{2\pi}T$: $\frac{R_1^2}{T_1}=\frac{R_2^2}{T_2}$.`, r`$T_2=T_1\left(\frac{R_2}{R_1}\right)^2=30\cdot86\,400\cdot\left(\frac{10}{7\times10^5}\right)^2\approx5{,}3\times10^{-4}$ s.`], r`$\approx5{,}3\times10^{-4}$ s (quase $2000$ voltas por segundo)`, {
        takeaway: r`Encolher muito $\Rightarrow$ girar absurdamente rápido (pulsares).`,
      }),
      exm(r`Pião de $0{,}5$ kg, CM a $4$ cm da ponta, $I=5\times10^{-4}$ kg·m², a $100$ rad/s ($g=10$). Taxa de precessão?`, r`$\Omega=\frac{Mgr}{I\omega}$.`, [r`$Mgr=0{,}5\cdot10\cdot0{,}04=0{,}2$ N·m.`, r`$I\omega=5\times10^{-4}\cdot100=0{,}05$ kg·m²/s.`, r`$\Omega=\frac{0{,}2}{0{,}05}=4$ rad/s.`], r`$4$ rad/s`, {
        takeaway: r`Precessão: torque dividido pelo momento angular.`,
      }),
      exm(r`$\vec r=\hat i+2\hat j$ m e $\vec p=3\hat i$ kg·m/s. $\vec L$?`, r`$\vec L=\vec r\times\vec p$.`, [r`$\hat i\times3\hat i=\vec0$; $2\hat j\times3\hat i=6(\hat j\times\hat i)=-6\hat k$.`], r`$-6\hat k$ kg·m²/s`, {
        takeaway: r`Só a parte de $\vec r$ perpendicular a $\vec p$ contribui.`,
      }),
    ],
    [
      exm(r`Barra de $M$ e $L$ em repouso numa mesa lisa recebe, na ponta, um impulso perpendicular $J$. Velocidade do CM e $\omega$?`, r`$J=Mv$; impulso angular em relação ao CM: $J\frac L2=\frac1{12}ML^2\omega$.`, [r`Translação: $J=Mv_{CM}\Rightarrow v_{CM}=\frac JM$.`, r`Rotação em torno do CM: $J\frac L2=\frac1{12}ML^2\omega\Rightarrow\omega=\frac{6J}{ML}$.`], r`$v=J/M$ e $\omega=6J/(ML)$`, {
        takeaway: r`Corpo livre: o CM translada como partícula e gira em torno do CM.`,
      }),
      exm(r`No caso anterior, que ponto da barra fica momentaneamente parado logo após o impulso?`, r`Velocidade de um ponto a $x$ do centro: $v_{CM}-\omega x=0$.`, [r`$x=\frac{v_{CM}}{\omega}=\frac{J/M}{6J/(ML)}=\frac L6$, do lado oposto à ponta atingida.`], r`A $L/6$ do centro, longe da ponta atingida (centro de percussão)`, {
        takeaway: r`É o "ponto doce" do taco: batendo ali, a mão não sente tranco.`,
      }),
      exm(r`Massa $m$ gira numa mesa lisa presa a um fio que passa por um furo; puxando o fio, o raio cai de $r_1$ a $r_2$. Razão das velocidades e trabalho feito?`, r`A tração aponta para o furo: torque zero, $L$ conserva.`, [r`$mv_1r_1=mv_2r_2\Rightarrow\frac{v_2}{v_1}=\frac{r_1}{r_2}$.`, r`$W=\Delta K=\frac12mv_1^2\left(\frac{r_1^2}{r_2^2}-1\right)$, positivo: quem puxa trabalha.`], r`$v_2/v_1=r_1/r_2$ e $W=\frac12mv_1^2(r_1^2/r_2^2-1)$`, {
        takeaway: r`Força central conserva $L$, mas pode mudar a energia.`,
      }),
      exm(r`Por que um helicóptero precisa de rotor de cauda?`, r`Sistema helicóptero: $L$ total começa zero.`, [r`O motor gira o rotor num sentido; pela conservação de $L$ (ou pela reação ao torque), a cabine tende a girar no oposto.`, r`O rotor de cauda empurra o ar de lado, fazendo um torque que compensa.`], r`Para anular o torque de reação do rotor principal`, {
        takeaway: r`Torques internos também vêm em pares: girar uma parte gira a outra ao contrário.`,
      }),
      exm(r`Mostre que $\frac{d\vec L}{dt}=\vec\tau$ para uma partícula.`, r`Derive $\vec r\times\vec p$ pela regra do produto.`, [r`$\frac{d\vec L}{dt}=\dot{\vec r}\times\vec p+\vec r\times\dot{\vec p}=\vec v\times m\vec v+\vec r\times\vec F$.`, r`$\vec v\times\vec v=\vec0$, então sobra $\vec r\times\vec F=\vec\tau$.`], r`O primeiro termo é zero; sobra $\vec r\times\vec F=\vec\tau$`, {
        takeaway: r`$\vec\tau=\frac{d\vec L}{dt}$ é a 2ª lei de Newton "vista" em rotação.`,
      }),
    ],
  ],
  moreTopics: [],
};
