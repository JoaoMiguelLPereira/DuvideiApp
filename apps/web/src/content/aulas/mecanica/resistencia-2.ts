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
          text: r`Num ponto, o estado plano é dado por $\sigma_x$, $\sigma_y$ e $\tau_{xy}$. Girando os eixos de um ângulo $\theta$, as tensões mudam, mas o estado é o mesmo; a soma $\sigma_x+\sigma_y$ não muda (é um invariante).`,
        },
        {
          type: "formula",
          title: "Equações de transformação",
          text: r`$$\sigma_{x'}=\frac{\sigma_x+\sigma_y}{2}+\frac{\sigma_x-\sigma_y}{2}\cos2\theta+\tau_{xy}\sin2\theta,$$ $$\tau_{x'y'}=-\frac{\sigma_x-\sigma_y}{2}\sin2\theta+\tau_{xy}\cos2\theta.$$`,
        },
      ],
    },
    {
      id: "principais",
      title: "Tensões principais e círculo de Mohr",
      blocks: [
        {
          type: "formula",
          title: "Tensões principais",
          text: r`$$\sigma_{1,2}=\sigma_{med}\pm R,\quad\sigma_{med}=\frac{\sigma_x+\sigma_y}{2},\quad R=\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}.$$ Nos planos principais não há cisalhamento; eles ficam em $\tan2\theta_p=\frac{2\tau_{xy}}{\sigma_x-\sigma_y}$. O cisalhamento máximo no plano é $R$, a $45^\circ$ dos planos principais.`,
        },
        {
          type: "text",
          text: r`**Círculo de Mohr:** centro em $(\sigma_{med},0)$ e raio $R$. Cada plano é um ponto do círculo; girar $\theta$ no material é girar $2\theta$ no círculo. Os extremos horizontais são $\sigma_1$ e $\sigma_2$.`,
        },
        {
          type: "warning",
          text: r`Cisalhamento máximo **absoluto**: considere também $\sigma_3=0$ (estado plano). Se $\sigma_1$ e $\sigma_2$ têm o mesmo sinal, $\tau_{abs}=\frac{\sigma_{1}}{2}$ (o maior em módulo), não $R$.`,
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Vasos de pressão e critérios de falha",
      blocks: [
        {
          type: "formula",
          title: "Vasos de parede fina",
          text: r`Cilindro: circunferencial $\sigma_c=\frac{pr}{t}$ e longitudinal $\sigma_l=\frac{pr}{2t}$. Esfera: $\sigma=\frac{pr}{2t}$ em todas as direções.`,
        },
        {
          type: "list",
          items: [
            r`**Tresca (dúcteis):** falha quando $\tau_{max}$ absoluto atinge $\frac{\sigma_e}{2}$. Para $\sigma$ e $\tau$ combinados: $\sqrt{\sigma^2+4\tau^2}\le\sigma_e$.`,
            r`**von Mises (dúcteis):** $\sigma_{VM}=\sqrt{\sigma_1^2-\sigma_1\sigma_2+\sigma_2^2}\le\sigma_e$. Para $\sigma$ e $\tau$: $\sqrt{\sigma^2+3\tau^2}$.`,
            r`**Rankine (frágeis):** falha quando a maior tensão principal atinge a resistência do material.`,
          ],
        },
        {
          type: "formula",
          title: "Hooke generalizada",
          text: r`$\varepsilon_x=\frac{\sigma_x-\nu\sigma_y}{E}$ (estado plano).`,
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
          type: "list",
          items: [
            r`**Hipostática:** menos vínculos que o necessário; é um mecanismo e se move.`,
            r`**Isostática:** vínculos na medida certa; as reações saem só do equilíbrio.`,
            r`**Hiperestática:** vínculos a mais; precisa de compatibilidade.`,
          ],
        },
        {
          type: "formula",
          title: "Contagem em treliças planas",
          text: r`Com $b$ barras, $r$ reações e $n$ nós: $b+r=2n$ é isostática; $b+r>2n$, hiperestática de grau $b+r-2n$; $b+r<2n$, hipostática. A contagem é necessária, mas a geometria também tem de ser estável.`,
        },
        {
          type: "text",
          text: r`Cada **rótula** interna numa viga ou pórtico dá uma equação a mais ($M=0$ nela). O **pórtico triarticulado** tem $4$ reações e $3+1$ equações; com carga uniforme $q$ no vão $L$ e flecha $f$, o empuxo horizontal é $H=\frac{qL^2}{8f}$.`,
        },
      ],
    },
    {
      id: "trelicas",
      title: "Treliças",
      blocks: [
        {
          type: "text",
          text: r`Hipóteses: barras retas ligadas por **rótulas**, cargas só nos nós. Assim cada barra só tem força axial, de **tração** (puxa o nó) ou **compressão** (empurra).`,
        },
        {
          type: "list",
          items: [
            r`**Método dos nós:** equilíbrio $\sum F_x=\sum F_y=0$ em cada nó, começando por um com no máximo $2$ incógnitas.`,
            r`**Método das seções:** corte até $3$ barras e use as $3$ equações do pedaço. Tomar momentos no encontro de duas barras cortadas isola a terceira.`,
            r`**Barras de força zero:** num nó sem carga com duas barras não colineares, as duas são nulas; com três barras, duas colineares, a terceira é nula.`,
          ],
        },
        {
          type: "example",
          statement: r`Treliça triangular: apoios em $A(0,0)$ e $C(4,0)$, nó $B(2;1{,}5)$ com $12$ kN para baixo. Forças nas barras?`,
          steps: [
            r`Reações: $6$ kN em cada apoio. A barra $AB$ mede $2{,}5$ m: $\sin=0{,}6$, $\cos=0{,}8$.`,
            r`Nó $A$: $F_{AB}\cdot0{,}6=6$, então $F_{AB}=10$ kN de compressão; $F_{AC}=10\cdot0{,}8=8$ kN de tração.`,
          ],
          answer: r`$AB=BC=10$ kN (compressão), $AC=8$ kN (tração)`,
        },
      ],
    },
    {
      id: "vigas",
      title: "Vigas isostáticas",
      blocks: [
        {
          type: "text",
          text: r`Biapoiada, em balanço e biapoiada com balanço são isostáticas. Uma reação negativa só significa que o sentido é o oposto do desenhado. Numa treliça, o banzo trabalha como as fibras de uma viga: força no banzo $\approx\frac{M}{h}$, com $h$ a altura da treliça.`,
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
          text: r`O grau é o número de reações (ou esforços internos) que sobram além das equações de equilíbrio. Viga engastada e apoiada: $4-3=1$. Biengastada: $6-3=3$ ($2$ se ignorarmos as forças axiais).`,
        },
        {
          type: "text",
          text: r`Vantagens: mais rigidez e redistribuição de esforços (se algo cede, outros caminhos levam a carga). Desvantagens: recalques de apoio e variações de temperatura geram esforços.`,
        },
      ],
    },
    {
      id: "forcas",
      title: "Método das forças",
      blocks: [
        {
          type: "list",
          items: [
            r`Retire vínculos até a estrutura ficar isostática; as reações retiradas viram incógnitas (**redundantes**).`,
            r`Calcule o deslocamento no ponto liberado causado pela carga e pela redundante.`,
            r`Imponha a **compatibilidade**: o deslocamento total ali é o que o vínculo real permite (em geral, zero).`,
          ],
        },
        {
          type: "example",
          statement: r`Viga engastada em $A$ e apoiada em $B$, com carga uniforme $q$. Reação em $B$?`,
          steps: [
            r`Tire o apoio $B$: o balanço desce $\frac{qL^4}{8EI}$ na ponta.`,
            r`A reação $R_B$ sozinha sobe $\frac{R_BL^3}{3EI}$.`,
            r`Compatibilidade: $\frac{R_BL^3}{3EI}=\frac{qL^4}{8EI}$.`,
          ],
          answer: r`$R_B=\frac{3qL}{8}$, $M_A=\frac{qL^2}{8}$`,
        },
      ],
    },
    {
      id: "casos",
      title: "Casos clássicos e deslocamentos",
      blocks: [
        {
          type: "list",
          items: [
            r`Engastada-apoiada com $P$ no meio: $R_{apoio}=\frac{5P}{16}$, $M_{engaste}=\frac{3PL}{16}$.`,
            r`Biengastada com $q$: $M_{extremos}=\frac{qL^2}{12}$, $M_{meio}=\frac{qL^2}{24}$.`,
            r`Biengastada com $P$ no meio: $M_{extremos}=M_{meio}=\frac{PL}{8}$.`,
            r`Viga contínua de dois vãos iguais com $q$: extremos $\frac{3qL}{8}$, apoio central $\frac{5qL}{4}$.`,
          ],
        },
        {
          type: "text",
          text: r`No **método dos deslocamentos** (Cross), as incógnitas são rotações. A rigidez de uma barra com a outra ponta engastada é $\frac{4EI}{L}$ (apoiada: $\frac{3EI}{L}$), e metade do momento aplicado passa para a ponta engastada (fator de transmissão $\frac12$).`,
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
          type: "formula",
          title: "Equação diferencial",
          text: r`$$EI\,\frac{d^2v}{dx^2}=M(x).$$ Integre duas vezes e use as condições de contorno: no apoio $v=0$; no engaste $v=0$ e $v'=0$.`,
        },
        {
          type: "list",
          items: [
            r`Balanço com $P$ na ponta: $v_{max}=\frac{PL^3}{3EI}$ e $\theta_{max}=\frac{PL^2}{2EI}$.`,
            r`Balanço com $q$: $v_{max}=\frac{qL^4}{8EI}$.`,
            r`Biapoiada com $P$ no meio: $v_{max}=\frac{PL^3}{48EI}$.`,
            r`Biapoiada com $q$: $v_{max}=\frac{5qL^4}{384EI}$.`,
          ],
        },
        {
          type: "text",
          text: r`Com várias cargas, use **superposição**: some as flechas de cada caso. Repare que a flecha cresce com $L^3$ ou $L^4$: dobrar o vão é muito pior que dobrar a carga.`,
        },
      ],
    },
    {
      id: "flambagem",
      title: "Flambagem",
      blocks: [
        {
          type: "formula",
          title: "Carga crítica de Euler",
          text: r`$$P_{cr}=\frac{\pi^2EI}{(KL)^2}.$$ $K=1$ biarticulada; $K=2$ engastada-livre; $K=0{,}5$ biengastada; $K\approx0{,}7$ engastada-articulada.`,
        },
        {
          type: "text",
          text: r`A coluna flamba em torno do eixo de **menor** $I$. Com o raio de giração $r=\sqrt{I/A}$, a tensão crítica é $\sigma_{cr}=\frac{\pi^2E}{(KL/r)^2}$. Euler só vale se $\sigma_{cr}$ ficar abaixo do escoamento, isto é, para esbeltez $\frac{KL}{r}>\pi\sqrt{E/\sigma_e}$.`,
        },
      ],
    },
    {
      id: "projeto",
      title: "Projeto de vigas e eixos",
      blocks: [
        {
          type: "text",
          text: r`**Vigas:** ache $M_{max}$ e escolha o perfil com $W\ge\frac{M_{max}}{\sigma_{adm}}$; depois verifique o cisalhamento e a flecha.`,
        },
        {
          type: "formula",
          title: "Eixos com flexão e torção",
          text: r`Seção circular maciça: $\tau_{max}=\frac{16}{\pi d^3}\sqrt{M^2+T^2}$ (Tresca) e $\sigma_{VM}=\frac{32}{\pi d^3}\sqrt{M^2+\frac34T^2}$.`,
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
