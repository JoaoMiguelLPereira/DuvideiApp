import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const solucoes: Lesson = {
  slug: "solucoes-e-separacao-de-misturas",
  title: "Soluções e Separação de Misturas",
  summary: "Concentrações, diluição, mistura de soluções, solubilidade e métodos de separação.",
  goals: [
    "Calcular concentração comum, molar, porcentagem e ppm",
    "Resolver diluições e misturas de soluções",
    "Interpretar solubilidade e soluções saturadas",
    "Escolher o método certo para separar uma mistura",
  ],
  sections: [
    {
      id: "concentracoes",
      title: "Concentrações: como medir quanto soluto existe",
      blocks: [
        {
          type: "text",
          text: r`Quando você prepara um café, dilui um reagente no laboratório ou analisa a qualidade da água de um rio, está lidando com uma **solução**: uma mistura homogênea formada por um **soluto** (a substância dissolvida, em geral em menor quantidade) e um **solvente** (quem dissolve, quase sempre a água). A **concentração** traduz em números o quanto de soluto existe em uma dada quantidade de solução ou de solvente.`,
        },
        {
          type: "intuition",
          title: "Mesma solução, réguas diferentes",
          text: r`Imagine $40\text{ g}$ de açúcar dissolvidos em $1\text{ L}$ de suco. Você pode descrever essa mesma garrafa em gramas por litro (prático no dia a dia), em mols por litro (essencial para estequiometria), em porcentagem em massa (como nos rótulos de produtos) ou em partes por milhão (quando o soluto aparece em quantidades minúsculas, como poluentes). Escolher a unidade certa economiza metade da conta.`,
        },
        {
          type: "formula",
          title: "Concentração comum e concentração molar (molaridade)",
          text: r`$$C = \frac{m_{\text{soluto}}}{V} \quad (\text{g/L}) \qquad\text{e}\qquad M = \frac{n_{\text{soluto}}}{V} \quad (\text{mol/L})$$ Como $n_{\text{soluto}} = \dfrac{m_{\text{soluto}}}{MM}$ (em que $MM$ é a massa molar em g/mol), as duas grandezas se conectam diretamente por: $$C = M \cdot MM.$$ Aqui, $V$ é sempre o **volume total da solução** (em litros), nunca apenas o volume do solvente.`,
        },
        {
          type: "list",
          items: [
            r`**Título ($\tau$) e porcentagem em massa ($\%$):** $\tau = \dfrac{m_{\text{soluto}}}{m_{\text{solução}}}$ e $\% = \tau \times 100\%$. Atenção: o denominador é a **massa total** ($m_{\text{soluto}} + m_{\text{solvente}}$).`,
            r`**Partes por milhão ($\text{ppm}$):** gramas de soluto por $10^6\text{ g}$ de solução. Na prática, $1\text{ ppm} = 1\text{ mg/kg}$ (e, em soluções aquosas diluídas com $d \approx 1\text{ kg/L}$, equivale a $1\text{ mg/L}$).`,
            r`**Molalidade ($W$):** $W = \dfrac{n_{\text{soluto}}}{m_{\text{solvente}}\text{ (kg)}}$, em mol/kg. Repare que aqui o denominador é a massa só do **solvente** em quilogramas.`,
            r`**Fração molar ($x_i$):** $x_i = \dfrac{n_i}{n_{\text{total}}}$ (adimensional). A soma das frações molares de todos os componentes vale sempre $1$.`,
          ],
        },
        {
          type: "compare",
          title: "Unidades por volume vs. unidades por massa",
          left: {
            label: r`Dependem do volume ($C$ e $M$)`,
            tone: "neutral",
            items: [
              r`Dividem pela medida do volume total da solução em litros ($V$).`,
              r`Mudam ligeiramente com a temperatura, porque líquidos dilatam quando aquecidos.`,
              r`São as mais usadas em titulações e reações em laboratório ($n = M \cdot V$).`,
            ],
          },
          right: {
            label: r`Independem da temperatura ($\%$, ppm, $W$, $x$)`,
            tone: "good",
            items: [
              r`Dividem por massa ou por número de mols, grandezas que não mudam com o aquecimento.`,
              r`A molalidade ($W$) é a régua padrão das propriedades coligativas.`,
              r`Cuidado clássico: só a molalidade usa a massa do **solvente** sozinho no denominador.`,
            ],
          },
        },
        {
          type: "recipe",
          title: r`Como ir de porcentagem ($\%$) e densidade ($d$) até a molaridade ($M$)`,
          steps: [
            r`**Escolha uma base de cálculo fixa:** adote $1\text{ L} = 1000\text{ mL}$ de solução (assim o número de mols encontrado já será a própria molaridade).`,
            r`**Ache a massa da solução usando a densidade:** $m_{\text{solução}} = d \cdot 1000\text{ mL}$ (com $d$ em g/mL).`,
            r`**Separe a massa de soluto pelo título:** $m_{\text{soluto}} = \tau \cdot m_{\text{solução}}$.`,
            r`**Converta para mols:** divida $m_{\text{soluto}}$ pela massa molar $MM$. Como a base foi $1\text{ L}$, esse valor já é $M$ em mol/L.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Da densidade e porcentagem até a molaridade",
          open: true,
          statement: r`Um frasco de $\mathrm{HCl}$ concentrado traz no rótulo $36{,}5\%$ em massa e densidade $1{,}18\text{ g/mL}$. Qual é a concentração em mol/L? (Dado: $MM_{\mathrm{HCl}} = 36{,}5\text{ g/mol}$.)`,
          understand: r`Queremos mols de $\mathrm{HCl}$ por litro de solução. Como porcentagem e densidade estão em termos de massa, vamos fixar $1\text{ L}$ ($1000\text{ mL}$) de solução e transformar esse volume em massa total, depois em massa de $\mathrm{HCl}$ e por fim em mols.`,
          steps: [
            r`**Calcule a massa de $1\text{ L}$ ($1000\text{ mL}$) de solução:** $$m_{\text{solução}} = 1{,}18\text{ g/mL} \times 1000\text{ mL} = 1180\text{ g}.$$`,
            r`**Encontre quanto disso é $\mathrm{HCl}$ puro ($36{,}5\%$):** $$m_{\mathrm{HCl}} = 0{,}365 \times 1180\text{ g} = 430{,}7\text{ g}.$$`,
            r`**Converta a massa de $\mathrm{HCl}$ para mols:** $$n_{\mathrm{HCl}} = \frac{430{,}7\text{ g}}{36{,}5\text{ g/mol}} = 11{,}8\text{ mol}.$$`,
            r`**Como esses $11{,}8\text{ mol}$ estão em $1\text{ L}$ de solução:** $M = \dfrac{11{,}8\text{ mol}}{1\text{ L}} = 11{,}8\text{ mol/L}$.`,
          ],
          answer: r`$11{,}8\text{ mol/L}$`,
          pitfalls: [
            r`Multiplicar $1{,}18$ por $36{,}5\%$ sem passar para $1000\text{ mL}$ e acabar achando a massa de soluto em apenas $1\text{ mL}$ (erro por um fator de $1000$).`,
          ],
          takeaway: r`A relação direta $M = \dfrac{1000 \cdot d \cdot \tau}{MM}$ (com $d$ em g/mL) nasce exatamente desses 4 passos — mas entendendo a receita você nunca esquece as unidades.`,
        },
        {
          type: "checkpoint",
          question: r`Você dissolve $10\text{ g}$ de sal em $90\text{ g}$ de água. Qual é a porcentagem em massa de sal na solução?`,
          options: [
            {
              label: r`$11{,}1\%$`,
              feedback: r`Atenção! Você dividiu $10\text{ g}$ apenas pela massa da água ($90\text{ g}$). A porcentagem em massa divide pela massa da **solução inteira** ($10 + 90 = 100\text{ g}$).`,
            },
            {
              label: r`$10\%$`,
              correct: true,
              feedback: r`Isso mesmo! A massa total da solução é $10\text{ g} + 90\text{ g} = 100\text{ g}$, então $\dfrac{10}{100}\times 100\% = 10\%$.`,
            },
            {
              label: r`$90\%$`,
              feedback: r`Esse é o percentual de água (solvente) na mistura, não o de sal (soluto).`,
            },
          ],
        },
      ],
    },
    {
      id: "diluicao",
      title: "Diluição e mistura de soluções",
      blocks: [
        {
          type: "text",
          text: r`No dia a dia do laboratório, quase nunca preparamos cada concentração do zero: partimos de uma solução concentrada (solução-estoque) e adicionamos solvente para deixá-la mais fraca — processo chamado de **diluição**. Também é comum juntar duas soluções já prontas para obter uma concentração intermediária.`,
        },
        {
          type: "intuition",
          title: "O princípio por trás de tudo: conservar o soluto",
          text: r`Se um copo tem 3 colheres de açúcar e você completa o copo com água pura, o líquido fica menos doce, mas **ainda existem exatamente 3 colheres de açúcar lá dentro**. A quantidade de soluto (em gramas ou em mols) antes e depois de adicionar solvente é idêntica.`,
        },
        {
          type: "formula",
          title: "Diluição",
          text: r`Como $n_{\text{soluto}} = M \cdot V$ (com $V$ em litros), conservar o soluto significa igualar o antes e o depois: $$M_1 V_1 = M_2 V_2 \qquad\text{ou}\qquad C_1 V_1 = C_2 V_2.$$ Como $V_1$ e $V_2$ aparecem um de cada lado, você pode usar qualquer unidade de volume (mL com mL, L com L), desde que seja a **mesma nos dois lados**. E lembre: $V_2 = V_1 + V_{\text{água adicionada}}$.`,
        },
        {
          type: "formula",
          title: "Mistura de soluções do mesmo soluto (sem reação)",
          text: r`Ao juntar duas soluções com o mesmo soluto, os mols se somam e os volumes também: $$M_f = \frac{M_1 V_1 + M_2 V_2}{V_1 + V_2}.$$`,
        },
        {
          type: "warning",
          text: r`A fórmula da soma acima **só vale se os solutos não reagirem entre si**. Se você misturar um ácido e uma base (como $\mathrm{HCl}$ e $\mathrm{NaOH}$), parte dos reagentes se neutraliza: calcule os mols iniciais de cada um, faça a estequiometria para descobrir quem sobra e só no final divida pelo volume total $V_1+V_2$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Mistura com reação química (ácido + base)",
          open: true,
          statement: r`Misturam-se $100\text{ mL}$ de $\mathrm{HCl}\ 0{,}2\text{ mol/L}$ com $100\text{ mL}$ de $\mathrm{NaOH}\ 0{,}1\text{ mol/L}$. Qual é a concentração de $\mathrm{HCl}$ que sobra na mistura final?`,
          understand: r`Como $\mathrm{HCl}$ (ácido) e $\mathrm{NaOH}$ (base) reagem na proporção $1:1$ ($\mathrm{HCl + NaOH \rightarrow NaCl + H_2O}$), não podemos simplesmente somar concentrações. Primeiro achamos quantos mols existem de cada um, vemos quem está em excesso e depois dividimos pelo volume total ($200\text{ mL} = 0{,}2\text{ L}$).`,
          steps: [
            r`**Calcule os mols iniciais de cada reagente** (passando o volume para litros: $100\text{ mL} = 0{,}1\text{ L}$): $$n_{\mathrm{HCl}} = 0{,}2\text{ mol/L} \times 0{,}1\text{ L} = 0{,}02\text{ mol}$$ $$n_{\mathrm{NaOH}} = 0{,}1\text{ mol/L} \times 0{,}1\text{ L} = 0{,}01\text{ mol}.$$`,
            r`**Faça a reação ($1:1$):** todo o $\mathrm{NaOH}$ ($0{,}01\text{ mol}$) é consumido neutralizando $0{,}01\text{ mol}$ de $\mathrm{HCl}$. Sobra ácido em excesso: $$n_{\mathrm{HCl\text{ sobra}}} = 0{,}02 - 0{,}01 = 0{,}01\text{ mol}.$$`,
            r`**Divida pelo volume total da mistura** ($V_{\text{total}} = 0{,}1 + 0{,}1 = 0{,}2\text{ L}$): $$M_{\mathrm{HCl\text{ final}}} = \frac{0{,}01\text{ mol}}{0{,}2\text{ L}} = 0{,}05\text{ mol/L}.$$`,
          ],
          answer: r`$0{,}05\text{ mol/L}$`,
          pitfalls: [
            r`Esquecer de somar os volumes e dividir os $0{,}01\text{ mol}$ por $0{,}1\text{ L}$ em vez de $0{,}2\text{ L}$.`,
          ],
          takeaway: r`Misturou reagentes? Sempre converta para **mols** primeiro, faça a reação e só no fim divida pelo volume total.`,
        },
        {
          type: "checkpoint",
          question: r`Você pega $100\text{ mL}$ de uma solução de $\mathrm{NaCl}\ 2\text{ mol/L}$ e adiciona $100\text{ mL}$ de água pura. O que acontece com o número de mols de $\mathrm{NaCl}$ e com a concentração molar?`,
          options: [
            {
              label: r`Os mols caem pela metade e a molaridade também cai pela metade`,
              feedback: r`Não! Adicionar água pura não retira sal do copo, então o número de mols de $\mathrm{NaCl}$ não muda.`,
            },
            {
              label: r`Os mols continuam iguais e a molaridade cai pela metade ($1\text{ mol/L}$)`,
              correct: true,
              feedback: r`Exato! O volume dobrou de $100\text{ mL}$ para $200\text{ mL}$, mas os mols de sal ficaram intactos — logo $M_2 = \dfrac{2 \cdot 100}{200} = 1\text{ mol/L}$.`,
            },
            {
              label: r`Ambos dobram porque o volume final dobrou`,
              feedback: r`Cuidado: ao dobrar o volume com solvente puro, a solução fica mais diluída (concentração diminui, não aumenta).`,
            },
          ],
        },
      ],
    },
    {
      id: "solubilidade",
      title: "Solubilidade e curvas de saturação",
      blocks: [
        {
          type: "text",
          text: r`Mesmo o sal de cozinha tem um limite de quanto consegue se dissolver em um copo d'água: depois de certo ponto, o excesso simplesmente afunda. O **coeficiente de solubilidade ($CS$)** mede exatamente esse teto: é a massa máxima de soluto que se dissolve em uma quantidade fixa de solvente (em geral $100\text{ g}$ de água) a uma dada temperatura.`,
        },
        {
          type: "list",
          items: [
            r`**Solução insaturada:** contém **menos** soluto do que o limite do $CS$. Ainda consegue dissolver mais se você adicionar.`,
            r`**Solução saturada:** atingiu exatamente o limite do $CS$. Se houver excesso não dissolvido no fundo do recipiente, chamamos de **solução saturada com corpo de fundo** (a fase líquida continua saturada no limite exato do $CS$).`,
            r`**Solução supersaturada:** contém **mais** soluto dissolvido do que o $CS$ permite naquela temperatura. É um estado instável (preparado aquecendo para dissolver mais e resfriando devagar sem agitar); qualquer perturbação faz o excesso cristalizar rapidamente.`,
          ],
        },
        {
          type: "intuition",
          title: "Por que a temperatura muda a solubilidade?",
          text: r`Para a maioria dos sais sólidos, dissolver em água absorve calor (dissolução **endotérmica**), então aquecer aumenta o $CS$ — a curva de solubilidade sobe da esquerda para a direita. Em alguns sais (como $\mathrm{Ce_2(SO_4)_3}$), a dissolução é **exotérmica** e a curva desce com o aquecimento. Já para **gases** dissolvidos em água (como $\mathrm{CO_2}$ no refrigerante ou $\mathrm{O_2}$ em rios), aquecer sempre diminui a solubilidade e faz o gás escapar.`,
        },
        {
          type: "recipe",
          title: "Como ler qualquer ponto em uma curva de solubilidade",
          steps: [
            r`**Ponto exatamente sobre a curva:** a solução está **saturada** naquela temperatura (contém o máximo dissolvido sem sobrar no fundo).`,
            r`**Ponto abaixo da curva:** a quantidade dissolvida é menor que o limite — solução **insaturada**.`,
            r`**Ponto acima da curva:** há mais soluto do que o limite para $100\text{ g}$ de água. Se todo esse excesso ainda estiver dissolvido (sistema instável), é **supersaturada**; se o excesso tiver afundado, é **saturada com corpo de fundo** (e a parte líquida fica exatamente sobre a curva).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Calculando quanto dissolve e quanto vai para o fundo",
          open: true,
          statement: r`A $20\,^\circ\mathrm{C}$, o coeficiente de solubilidade do $\mathrm{NaCl}$ é $36\text{ g}/100\text{ g}$ de água. Se colocarmos $90\text{ g}$ de $\mathrm{NaCl}$ em $200\text{ g}$ de água a $20\,^\circ\mathrm{C}$, o que acontece?`,
          understand: r`O $CS$ dado vale para $100\text{ g}$ de água, mas temos $200\text{ g}$ de água (o dobro de solvente). Primeiro achamos o limite proporcional para $200\text{ g}$ de água e depois comparamos com os $90\text{ g}$ adicionados.`,
          steps: [
            r`**Ajuste o limite para a massa de água disponível:** se $100\text{ g}$ de água dissolvem até $36\text{ g}$ de sal, então $200\text{ g}$ dissolvem no máximo: $$m_{\text{máx}} = 2 \times 36\text{ g} = 72\text{ g de }\mathrm{NaCl}.$$`,
            r`**Compare com o que foi colocado ($90\text{ g}$):** como $90\text{ g} > 72\text{ g}$, a solução satura em $72\text{ g}$ e o restante precipita no fundo: $$m_{\text{fundo}} = 90\text{ g} - 72\text{ g} = 18\text{ g}.$$`,
          ],
          answer: r`Forma-se uma solução saturada ($72\text{ g}$ dissolvidos) com $18\text{ g}$ de corpo de fundo.`,
          takeaway: r`Nunca compare a massa de soluto direto com o $CS$ sem antes conferir se a massa de solvente é mesmo $100\text{ g}$!`,
        },
        {
          type: "checkpoint",
          question: r`A $60\,^\circ\mathrm{C}$, o $CS$ de um sal é $110\text{ g}/100\text{ g}$ de água; a $20\,^\circ\mathrm{C}$, cai para $30\text{ g}/100\text{ g}$ de água. Se você preparar uma solução saturada em $100\text{ g}$ de água a $60\,^\circ\mathrm{C}$ e resfriar até $20\,^\circ\mathrm{C}$ com agitação, quanta massa cristaliza no fundo?`,
          options: [
            {
              label: r`$30\text{ g}$`,
              feedback: r`Cuidado: $30\text{ g}$ é o que permanece **dissolvido** a $20\,^\circ\mathrm{C}$, não o que precipitou.`,
            },
            {
              label: r`$80\text{ g}$`,
              correct: true,
              feedback: r`Exato! A $60\,^\circ\mathrm{C}$ havia $110\text{ g}$ dissolvidos. Ao esfriar para $20\,^\circ\mathrm{C}$, a água só segura $30\text{ g}$, então $110 - 30 = 80\text{ g}$ cristalizam no fundo.`,
            },
            {
              label: r`$110\text{ g}$`,
              feedback: r`$110\text{ g}$ era o total inicial dissolvido a $60\,^\circ\mathrm{C}$; parte dele ($30\text{ g}$) continua dissolvida a $20\,^\circ\mathrm{C}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "separacao",
      title: "Separação de misturas: qual método escolher",
      blocks: [
        {
          type: "text",
          text: r`Para escolher o método certo de separação sem decorar uma lista infinita, faça duas perguntas na ordem: **a mistura é homogênea (uma fase) ou heterogênea (duas ou mais fases)?** E **qual propriedade física é diferente entre os componentes** (tamanho de partícula, densidade, ponto de ebulição, magnetismo ou afinidade química)?`,
        },
        {
          type: "recipe",
          title: "Roteiro rápido de decisão",
          steps: [
            r`**Mistura heterogênea de sólidos:** use **separação magnética** (se um for magnético, como ferro), **peneiração** (tamanhos diferentes), **levigação** (densidades diferentes com corrente de água, como ouro e areia) ou **dissolução fracionada** (adicione um solvente que dissolva só um deles e depois filtre).`,
            r`**Mistura heterogênea sólido + líquido:** use **filtração** (retém o sólido no filtro, como areia e água), **decantação** (espera o sólido mais denso afundar) ou **centrifugação** (acelera a decantação girando rápido).`,
            r`**Mistura heterogênea de líquidos imiscíveis:** use **decantação em funil de separação** (água e óleo separam em duas camadas; escoa-se a mais densa por baixo).`,
            r`**Mistura homogênea (solução):** para sólido dissolvido, use **evaporação** (perde-se o líquido, como sal marinho) ou **destilação simples** (recupera-se o líquido puro). Para líquidos miscíveis, use **destilação fracionada** (pontos de ebulição diferentes). Para pigmentos ou traços, use **cromatografia**.`,
          ],
        },
        {
          type: "compare",
          title: "Destilação simples vs. Destilação fracionada",
          left: {
            label: "Destilação simples",
            tone: "neutral",
            items: [
              r`Separa **sólido dissolvido + líquido** (ex.: água e sal) ou líquidos com pontos de ebulição muito distantes.`,
              r`O líquido evapora, passa pelo condensador e é recolhido puro; o sólido fica no balão.`,
            ],
          },
          right: {
            label: "Destilação fracionada",
            tone: "neutral",
            items: [
              r`Separa **líquidos miscíveis** (ex.: água e etanol; frações do petróleo).`,
              r`Usa uma **coluna de fracionamento** para separar quem ferve primeiro (mais volátil) de quem ferve depois.`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Cromatografia:** uma fase móvel (solvente ou gás) arrasta os componentes sobre uma fase estacionária (como papel). Substâncias com maior afinidade pela fase móvel caminham mais rápido e se separam em faixas.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Separando uma mistura em três etapas",
          open: true,
          statement: r`Como separar completamente uma mistura sólida formada por limalha de ferro, sal de cozinha ($\mathrm{NaCl}$) e areia fina, recuperando os três componentes secos?`,
          understand: r`Temos três sólidos com propriedades diferentes: apenas o ferro é magnético, apenas o sal é solúvel em água e a areia é insolúvel. Podemos atacar uma propriedade de cada vez.`,
          steps: [
            r`**Separação magnética:** passe um ímã sobre a mistura seca para atrair e retirar toda a limalha de ferro. Sobram sal e areia.`,
            r`**Dissolução fracionada + filtração:** adicione água para dissolver apenas o sal (a areia não dissolve) e filtre. A areia fica retida no filtro (basta secar), e passa uma solução aquosa de sal.`,
            r`**Evaporação ou destilação simples:** aqueça a água salgada para evaporar a água e recuperar o sal seco no fundo do recipiente.`,
          ],
          answer: r`Separação magnética $\to$ dissolução em água + filtração $\to$ evaporação (ou destilação simples).`,
          takeaway: r`Em misturas com 3 ou mais componentes, comece pelo método que tira um componente limpo sem sujar os outros (como ímã ou peneira) e deixe a dissolução/destilação para o final.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o método mais adequado para separar uma mistura homogênea de água e acetona (líquidos miscíveis com pontos de ebulição $100\,^\circ\mathrm{C}$ e $56\,^\circ\mathrm{C}$)?`,
          options: [
            {
              label: r`Funil de separação (decantação)`,
              feedback: r`O funil de separação só funciona para líquidos **imiscíveis** (que formam duas camadas, como água e óleo). Água e acetona formam uma única fase.`,
            },
            {
              label: r`Filtração simples`,
              feedback: r`A filtração retém sólidos insolúveis; líquidos dissolvidos um no outro atravessam o filtro juntos.`,
            },
            {
              label: r`Destilação fracionada`,
              correct: true,
              feedback: r`Perfeito! Como são líquidos miscíveis com pontos de ebulição diferentes, a coluna de fracionamento separa primeiro o líquido mais volátil (acetona, a $56\,^\circ\mathrm{C}$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`$20$ g de açúcar em $500$ mL de solução. Concentração em g/L?`, r`$\frac{m}{V}$ com $V$ em litros.`, [r`$\frac{20}{0{,}5}$.`], r`$40$ g/L`),
      ex(r`$0{,}5$ mol de $\mathrm{NaCl}$ em $2$ L. Concentração molar?`, r`$\frac nV$.`, [r`$\frac{0{,}5}{2}$.`], r`$0{,}25$ mol/L`),
      ex(r`Massa de $\mathrm{NaOH}$ ($40$ g/mol) para $1$ L de solução $0{,}1$ mol/L.`, r`$n=MV$.`, [r`$0{,}1$ mol $\cdot40$.`], r`$4$ g`),
      ex(r`Como separar areia de água?`, r`Sólido insolúvel.`, [r`Passe por um filtro.`], r`Filtração`),
      ex(r`Como separar água de óleo?`, r`Líquidos que não se misturam.`, [r`Deixe separar em camadas e escoe a de baixo.`], r`Decantação (funil de separação)`),
    ],
    [
      ex(r`$100$ mL de solução $2$ mol/L são diluídos até $0{,}5$ mol/L. Volume final?`, r`$M_1V_1=M_2V_2$.`, [r`$2\cdot100=0{,}5\cdot V_2$.`], r`$400$ mL`),
      ex(r`$10$ g de sal em $90$ g de água. Porcentagem em massa?`, r`Massa da solução: $100$ g.`, [r`$\frac{10}{100}$.`], r`$10\%$`),
      ex(r`$0{,}002$ g de chumbo em $1$ kg de água. Concentração em ppm?`, r`mg por kg.`, [r`$2$ mg/kg.`], r`$2$ ppm`),
      ex(r`Misturam-se $100$ mL de $\mathrm{NaCl}$ $1$ mol/L com $300$ mL de $\mathrm{NaCl}$ $3$ mol/L. Concentração final?`, r`Some os mols.`, [r`$\frac{0{,}1+0{,}9}{0{,}4}$.`], r`$2{,}5$ mol/L`),
      ex(r`Como obter sal da água do mar? E separar água de etanol?`, r`Sólido dissolvido; líquidos miscíveis.`, [r`Evaporar a água; destilar aproveitando os pontos de ebulição diferentes.`], r`Evaporação; destilação fracionada`),
    ],
    [
      ex(r`$\mathrm{HCl}$ com $36{,}5\%$ em massa e densidade $1{,}18$ g/mL: concentração em mol/L?`, r`Trabalhe com $1$ L.`, [r`$1180\cdot0{,}365=430{,}7$ g $=11{,}8$ mol.`], r`$\approx11{,}8$ mol/L`),
      ex(r`A solubilidade do $\mathrm{NaCl}$ é $36$ g/$100$ g de água. Colocam-se $50$ g em $100$ g de água. O que acontece?`, r`Compare com o limite.`, [r`Dissolvem $36$ g; sobram $14$ g.`], r`Solução saturada com $14$ g de corpo de fundo`),
      ex(r`Misturam-se $100$ mL de $\mathrm{HCl}$ $0{,}2$ mol/L com $100$ mL de $\mathrm{NaOH}$ $0{,}1$ mol/L. Concentração de $\mathrm{HCl}$ que sobra?`, r`Eles reagem $1:1$.`, [r`$0{,}02-0{,}01=0{,}01$ mol de $\mathrm{HCl}$ em $0{,}2$ L.`], r`$0{,}05$ mol/L`),
      ex(r`$58{,}5$ g de $\mathrm{NaCl}$ em $500$ g de água. Molalidade?`, r`mol de soluto por kg de solvente.`, [r`$1$ mol / $0{,}5$ kg.`], r`$2$ mol/kg`),
      ex(r`Como o petróleo é separado em gasolina, querosene, diesel...?`, r`Faixas de ebulição.`, [r`Numa torre, cada fração condensa numa altura diferente.`], r`Destilação fracionada`),
    ],
    [
      ex(r`Que volume de $\mathrm{HCl}$ $12$ mol/L prepara $500$ mL de $\mathrm{HCl}$ $0{,}6$ mol/L?`, r`$M_1V_1=M_2V_2$.`, [r`$12V_1=0{,}6\cdot500$.`], r`$25$ mL`),
      ex(r`$1$ mol de etanol com $4$ mol de água. Fração molar do etanol?`, r`$\frac{n_i}{n_{total}}$.`, [r`$\frac15$.`], r`$0{,}2$`),
      ex(r`Misturam-se $100$ mL de $\mathrm{NaCl}$ $0{,}2$ mol/L com $100$ mL de $\mathrm{CaCl_2}$ $0{,}2$ mol/L. Concentração de $\mathrm{Cl^-}$?`, r`Cada $\mathrm{CaCl_2}$ dá dois $\mathrm{Cl^-}$.`, [r`$\mathrm{Cl^-}$: $0{,}02+0{,}04=0{,}06$ mol em $0{,}2$ L.`], r`$0{,}3$ mol/L`),
      ex(r`Como separar limalha de ferro de enxofre em pó?`, r`Propriedade especial do ferro.`, [r`Passe um ímã.`], r`Separação magnética`),
      ex(r`Explique a cromatografia em papel.`, r`Duas fases.`, [r`Um solvente sobe pelo papel e arrasta as substâncias com velocidades diferentes, conforme a afinidade com o papel e com o solvente.`], r`Separação por diferença de afinidade`),
    ],
  ],
  moreTopics: [],
};

export const termoquimica: Lesson = {
  slug: "termoquimica",
  title: "Termoquímica",
  summary: "Entalpia, reações exo e endotérmicas, lei de Hess, entalpias de formação e de ligação.",
  goals: [
    "Distinguir processos exotérmicos e endotérmicos",
    "Aplicar a lei de Hess",
    "Calcular ΔH com entalpias de formação",
    "Calcular ΔH com energias de ligação e por calorimetria",
  ],
  sections: [
    {
      id: "entalpia",
      title: "Entalpia: por que reações esquentam ou esfriam",
      blocks: [
        {
          type: "text",
          text: r`Queimar um combustível libera calor, enquanto misturar certos sais em água deixa o frasco gelado na hora. Isso acontece porque as ligações químicas armazenam energia: ao rearranjar os átomos, o conteúdo de energia muda. A pressão constante (que é o caso da maioria das reações em recipientes abertos), chamamos esse conteúdo de calor de **entalpia ($H$)**. Não medimos $H$ absoluto, apenas a variação durante o processo: $$\Delta H = H_{\text{produtos}} - H_{\text{reagentes}}.$$`,
        },
        {
          type: "intuition",
          title: "Olhe sempre do ponto de vista das moléculas",
          text: r`Pense em $H$ como uma "conta de energia" do sistema químico. Se a reação **libera** calor para fora (como uma fogueira), os produtos ficam com menos energia que os reagentes — o saldo caiu, então $\Delta H < 0$ (e você, que está fora, sente esquentar). Se a reação **absorve** calor de fora (como gelo derretendo), os produtos acumulam mais energia — o saldo subiu, então $\Delta H > 0$ (e o ambiente ao redor esfria).`,
        },
        {
          type: "compare",
          title: "Exotérmica vs. Endotérmica",
          left: {
            label: r`Exotérmica ($\Delta H < 0$)`,
            tone: "neutral",
            items: [
              r`**Libera** calor para a vizinhança (o frasco esquenta).`,
              r`$H_{\text{produtos}} < H_{\text{reagentes}}$.`,
              r`Exemplos: combustões, neutralização ácido-base, condensação e solidificação.`,
            ],
          },
          right: {
            label: r`Endotérmica ($\Delta H > 0$)`,
            tone: "neutral",
            items: [
              r`**Absorve** calor da vizinhança (o frasco esfria).`,
              r`$H_{\text{produtos}} > H_{\text{reagentes}}$.`,
              r`Exemplos: fusão, vaporização, fotossíntese e dissolução de $\mathrm{NH_4NO_3}$ (compressas frias).`,
            ],
          },
        },
        {
          type: "list",
          items: [
            r`**Inverter a reação troca o sinal de $\Delta H$:** se $\mathrm{A \rightarrow B}$ tem $\Delta H = -50\text{ kJ}$, então $\mathrm{B \rightarrow A}$ tem $\Delta H = +50\text{ kJ}$.`,
            r`**Multiplicar a reação multiplica o $\Delta H$:** o dobro de reagentes libera ou absorve o dobro de calor.`,
            r`**O estado físico importa:** formar $\mathrm{H_2O(l)}$ libera mais calor do que formar $\mathrm{H_2O(g)}$, porque passar de vapor para líquido também libera calor.`,
          ],
        },
        {
          type: "warning",
          text: r`Cuidado quando a prova escreve o calor **dentro** da equação sem o símbolo $\Delta H$: se está do lado dos **produtos** ($\mathrm{A \to B + 50\text{ kJ}}$), o processo **liberou** calor ($\Delta H = -50\text{ kJ}$, exotérmico). Se está do lado dos **reagentes** ($\mathrm{A + 50\text{ kJ} \to B}$), o processo **absorveu** calor ($\Delta H = +50\text{ kJ}$, endotérmico).`,
        },
        {
          type: "checkpoint",
          question: r`Quando um cubo de gelo derrete na sua mão, sua mão sente frio. O processo de fusão do gelo é:`,
          options: [
            {
              label: r`Exotérmico ($\Delta H < 0$), porque a mão esfriou`,
              feedback: r`Cuidado com a troca de referencial! A mão esfriou justamente porque cedeu calor para o gelo. Quem recebe calor é o sistema (gelo), logo $\Delta H > 0$.`,
            },
            {
              label: r`Endotérmico ($\Delta H > 0$), porque o gelo absorveu calor da mão`,
              correct: true,
              feedback: r`Perfeito! O gelo precisa absorver energia para quebrar a rede cristalina e virar água líquida, tirando calor da sua mão.`,
            },
          ],
        },
      ],
    },
    {
      id: "hess",
      title: "Lei de Hess: somando caminhos conhecidos",
      blocks: [
        {
          type: "text",
          text: r`Muitas vezes não dá para medir o $\Delta H$ de uma reação diretamente no calorímetro — por exemplo, queimar carbono para produzir apenas $\mathrm{CO}$ sem formar $\mathrm{CO_2}$ junto é quase impossível na prática. A **Lei de Hess** resolve isso permitindo calcular o $\Delta H$ indiretamente a partir de outras equações.`,
        },
        {
          type: "formula",
          title: "Lei de Hess",
          text: r`A variação de entalpia ($\Delta H$) depende **apenas dos estados inicial e final**, não do caminho intermediário. Logo, se você combinar equações termoquímicas (invertendo ou multiplicando quando necessário) até obter a reação desejada, o $\Delta H$ total será a **mesma combinação algébrica** dos $\Delta H$ parciais.`,
        },
        {
          type: "intuition",
          title: "Subir direto ou dar a volta",
          text: r`Se você sai do $1^\circ$ andar e chega ao $5^\circ$, a variação de altura é $+4$ andares — pouco importa se foi direto de elevador ou se subiu até o $8^\circ$ e desceu $3$ andares. Na termoquímica, a energia total funciona igual.`,
        },
        {
          type: "recipe",
          title: "Como resolver qualquer questão pela Lei de Hess",
          steps: [
            r`**Olhe para a equação-alvo:** identifique reagentes, produtos e coeficientes exatos que você precisa obter no final.`,
            r`**Ajuste uma equação dada por vez:** escolha uma substância que apareça em **apenas uma** das equações dadas. Se ela estiver do lado errado, inverta a equação (trocando o sinal de $\Delta H$); se o coeficiente não bater, multiplique ou divida toda a equação (e o $\Delta H$ também).`,
            r`**Some as equações ajustadas:** substâncias iguais em lados opostos (setas contrárias) se cancelam. O que sobrar deve ser exatamente a equação-alvo.`,
            r`**Some os $\Delta H$ já ajustados** para achar o $\Delta H$ final.`,
          ],
        },
        {
          type: "example",
          title: r`Exemplo guiado 1 — Encontrando $\Delta H$ pela Lei de Hess`,
          open: true,
          statement: r`Dadas as equações:
(I) $\mathrm{C(s) + O_2(g) \rightarrow CO_2(g)} \quad \Delta H_1 = -394\text{ kJ}$
(II) $\mathrm{CO(g) + \tfrac{1}{2}O_2(g) \rightarrow CO_2(g)} \quad \Delta H_2 = -283\text{ kJ}$
Calcule o $\Delta H$ da formação de $\mathrm{CO}$: $\mathrm{C(s) + \tfrac{1}{2}O_2(g) \rightarrow CO(g)}$.`,
          understand: r`Queremos $\mathrm{C(s)}$ com coeficiente $1$ nos reagentes e $\mathrm{CO(g)}$ com coeficiente $1$ nos produtos, sem $\mathrm{CO_2}$ na resposta final.`,
          steps: [
            r`**Ajuste a equação (I):** o $\mathrm{C(s)}$ já está nos reagentes com coeficiente $1$, exatamente como na equação-alvo. Então **mantemos (I)** como está ($\Delta H_1 = -394\text{ kJ}$).`,
            r`**Ajuste a equação (II):** o $\mathrm{CO(g)}$ precisa estar nos **produtos**, mas em (II) ele aparece nos reagentes. Logo, **invertemos (II)** e trocamos o sinal de $\Delta H_2$: $$\mathrm{CO_2(g) \rightarrow CO(g) + \tfrac{1}{2}O_2(g)} \qquad \Delta H_2' = +283\text{ kJ}.$$`,
            r`**Some as duas equações ajustadas:** o $\mathrm{CO_2(g)}$ aparece uma vez nos produtos e outra nos reagentes, cancelando-se. Já $\mathrm{O_2(g)}$ nos reagentes ($1\text{ mol}$) menos $\tfrac{1}{2}\text{ mol}$ nos produtos deixa $\tfrac{1}{2}\mathrm{O_2(g)}$ nos reagentes: $$\mathrm{C(s) + \tfrac{1}{2}O_2(g) \rightarrow CO(g)}.$$`,
            r`**Some os $\Delta H$:** $\Delta H = -394 + 283 = -111\text{ kJ}$.`,
          ],
          answer: r`$-111\text{ kJ}$`,
          pitfalls: [
            r`Inverter a equação para ajustar os reagentes e esquecer de trocar o sinal do $\Delta H$.`,
          ],
          takeaway: r`Use substâncias exclusivas de uma única equação como guia — quem aparece em todas (como $\mathrm{O_2}$) se ajeita sozinho no cancelamento.`,
        },
        {
          type: "checkpoint",
          question: r`Se $\mathrm{N_2(g) + 3H_2(g) \rightarrow 2NH_3(g)}$ tem $\Delta H = -92\text{ kJ}$, qual é o $\Delta H$ da reação inversa dividida por $2$, isto é, $\mathrm{NH_3(g) \rightarrow \tfrac{1}{2}N_2(g) + \tfrac{3}{2}H_2(g)}$?`,
          options: [
            {
              label: r`$-46\text{ kJ}$`,
              feedback: r`Você dividiu por $2$, mas esqueceu de inverter o sinal ao inverter a reação!`,
            },
            {
              label: r`$+46\text{ kJ}$`,
              correct: true,
              feedback: r`Perfeito! Inverter a reação troca $-92$ para $+92\text{ kJ}$, e dividir os coeficientes por $2$ reduz pela metade: $+46\text{ kJ}$.`,
            },
            {
              label: r`$+184\text{ kJ}$`,
              feedback: r`Você inverteu o sinal corretamente, mas multiplicou por $2$ em vez de dividir por $2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "formacao-ligacao",
      title: "Formação, energias de ligação e calorimetria",
      blocks: [
        {
          type: "text",
          text: r`Além da Lei de Hess, você tem três ferramentas diretas para calcular calor de reação em prova: usar tabelas de entalpia de formação, somar energias de ligação ou medir a variação de temperatura na água (calorimetria).`,
        },
        {
          type: "formula",
          title: r`1. Por entalpias de formação ($\Delta H_f^\circ$)`,
          text: r`$$\Delta H = \sum n\,\Delta H_f^\circ(\text{produtos}) - \sum n\,\Delta H_f^\circ(\text{reagentes}).$$ A entalpia padrão de formação ($\Delta H_f^\circ$) é o $\Delta H$ para formar $1\text{ mol}$ da substância a partir de suas **substâncias simples no estado padrão** ($\mathrm{O_2(g)}$, $\mathrm{H_2(g)}$, $\mathrm{C(\text{grafite})}$ etc.), as quais têm $\Delta H_f^\circ = 0$ por definição. Multiplique sempre pelos coeficientes estequiométricos $n$.`,
        },
        {
          type: "formula",
          title: r`2. Por energias de ligação ($E_{\text{lig}}$)`,
          text: r`Quebrar uma ligação química sempre **absorve** energia ($+$); formar uma ligação nova sempre **libera** energia ($-$). Por isso, o balanço fica invertido em relação à formação: $$\Delta H = \sum E(\text{ligações quebradas}) - \sum E(\text{ligações formadas}).$$`,
        },
        {
          type: "compare",
          title: "Não confunda a ordem da subtração!",
          left: {
            label: r`Por entalpia de formação ($\Delta H_f$)`,
            tone: "neutral",
            items: [
              r`**Produtos $-$ Reagentes** (igual à própria definição $\Delta H = H_f - H_i$).`,
              r`Substâncias simples no estado padrão valem **zero**.`,
              r`Os valores da tabela costumam vir com sinais $+$ ou $-$.`,
            ],
          },
          right: {
            label: "Por energia de ligação ($E$)",
            tone: "neutral",
            items: [
              r`**Quebradas (reagentes) $-$ Formadas (produtos)**.`,
              r`Substâncias simples **NÃO** valem zero (a ligação $\mathrm{O=O}$ precisa ser quebrada!).`,
              r`As energias de ligação tabeladas são todas positivas.`,
            ],
          },
        },
        {
          type: "example",
          title: r`Exemplo guiado 2 — Calculando $\Delta H$ por entalpias de formação`,
          open: true,
          statement: r`Calcule o $\Delta H$ da combustão do metano: $\mathrm{CH_4(g) + 2O_2(g) \rightarrow CO_2(g) + 2H_2O(l)}$.
Dados ($\Delta H_f^\circ$ em kJ/mol): $\mathrm{CH_4(g)} = -75$; $\mathrm{CO_2(g)} = -394$; $\mathrm{H_2O(l)} = -286$.`,
          understand: r`Temos os valores de $\Delta H_f^\circ$ das substâncias compostas. O $\mathrm{O_2(g)}$ é substância simples no estado padrão, então $\Delta H_f^\circ(\mathrm{O_2}) = 0$. Basta multiplicar cada valor pelo coeficiente e fazer Produtos $-$ Reagentes.`,
          steps: [
            r`**Some os produtos** (lembrando do coeficiente $2$ na água): $$H_{\text{produtos}} = 1(-394) + 2(-286) = -394 - 572 = -966\text{ kJ}.$$`,
            r`**Some os reagentes** (lembrando que $\mathrm{O_2}$ vale $0$): $$H_{\text{reagentes}} = 1(-75) + 2(0) = -75\text{ kJ}.$$`,
            r`**Subtraia Produtos $-$ Reagentes** (cuidado com o jogo de sinais!): $$\Delta H = -966 - (-75) = -966 + 75 = -891\text{ kJ}.$$`,
          ],
          answer: r`$-891\text{ kJ/mol de }\mathrm{CH_4}$`,
          pitfalls: [
            r`Errar o sinal duplo em $-(-75)$ ou esquecer de multiplicar o $\Delta H_f^\circ$ da água por $2$.`,
          ],
        },
        {
          type: "example",
          title: r`Tente você antes de abrir — Calculando $\Delta H$ por energias de ligação`,
          open: false,
          statement: r`Calcule o $\Delta H$ de $\mathrm{H_2(g) + Cl_2(g) \rightarrow 2HCl(g)}$ sabendo as energias de ligação (kJ/mol): $\mathrm{H-H} = 436$, $\mathrm{Cl-Cl} = 243$ e $\mathrm{H-Cl} = 432$.`,
          understand: r`Nos reagentes quebramos $1$ ligação $\mathrm{H-H}$ e $1$ ligação $\mathrm{Cl-Cl}$; nos produtos formamos $2$ ligações $\mathrm{H-Cl}$.`,
          steps: [
            r`**Energia absorvida para quebrar:** $436 + 243 = 679\text{ kJ}$.`,
            r`**Energia liberada ao formar $2\,\mathrm{H-Cl}$:** $2 \times 432 = 864\text{ kJ}$.`,
            r`**Quebradas $-$ Formadas:** $\Delta H = 679 - 864 = -185\text{ kJ}$.`,
          ],
          answer: r`$-185\text{ kJ}$`,
          takeaway: r`Antes de somar energias de ligação, sempre desenhe ou conte quantas ligações existem em cada molécula (ex.: $\mathrm{CH_4}$ tem $4$ ligações $\mathrm{C-H}$, e $\mathrm{CO_2}$ tem $2$ duplas $\mathrm{C=O}$).`,
        },
        {
          type: "formula",
          title: r`3. Calorimetria ($q = m\,c\,\Delta T$)`,
          text: r`$$q = m\,c\,\Delta T$$ Em um calorímetro, o calor $q$ absorvido ou perdido pela água (ou solução) depende da massa $m$ (em g), do calor específico $c$ (para a água, $c = 4{,}18\text{ J/(g}\cdot^\circ\text{C)} \approx 1\text{ cal/(g}\cdot^\circ\text{C)}$) e da variação de temperatura $\Delta T = T_f - T_i$. Se a água esquentou ($q_{\text{água}} > 0$), quem liberou esse calor foi a reação ($q_{\text{reação}} = -q_{\text{água}}$).`,
        },
        {
          type: "example",
          title: r`Exemplo guiado 3 — Do calorímetro para o $\Delta H$ em kJ/mol`,
          open: true,
          statement: r`A combustão de $0{,}01\text{ mol}$ de um combustível aquece $200\text{ g}$ de água de $20\,^\circ\mathrm{C}$ para $25\,^\circ\mathrm{C}$ em um calorímetro ideal. Calcule o $\Delta H$ de combustão por mol desse combustível. (Dado: $c_{\text{água}} = 4{,}18\text{ J/(g}\cdot^\circ\text{C)}$.)`,
          understand: r`Primeiro medimos quanto calor a água recebeu usando $q_{\text{água}} = m\,c\,\Delta T$. Depois invertemos o sinal para achar o calor liberado pela reação e dividimos pelos $0{,}01\text{ mol}$ queimados para obter o valor por mol.`,
          steps: [
            r`**Calcule o calor absorvido pela água** ($\Delta T = 25 - 20 = 5\,^\circ\mathrm{C}$): $$q_{\text{água}} = 200 \times 4{,}18 \times 5 = 4180\text{ J} = 4{,}18\text{ kJ}.$$`,
            r`**Troque o sinal para a reação:** a água esquentou porque a combustão liberou calor: $$q_{\text{reação}} = -4{,}18\text{ kJ}.$$`,
            r`**Divida pelo número de mols reagidos ($0{,}01\text{ mol}$):** $$\Delta H = \frac{-4{,}18\text{ kJ}}{0{,}01\text{ mol}} = -418\text{ kJ/mol}.$$`,
          ],
          answer: r`$-418\text{ kJ/mol}$`,
          pitfalls: [
            r`Esquecer o sinal negativo (toda combustão tem $\Delta H < 0$) ou deixar a resposta em Joules por $0{,}01\text{ mol}$ sem dividir pelo número de mols.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Para calcular o $\Delta H$ de uma reação usando uma tabela de **energias de ligação**, qual conta devemos fazer?`,
          options: [
            {
              label: r`$\sum E(\text{produtos}) - \sum E(\text{reagentes})$`,
              feedback: r`Essa ordem (produtos menos reagentes) vale para entalpias de formação ($\Delta H_f^\circ$), não para energias de ligação!`,
            },
            {
              label: r`$\sum E(\text{ligações quebradas}) - \sum E(\text{ligações formadas})$`,
              correct: true,
              feedback: r`Exato! Quebrar ligações (nos reagentes) custa energia ($+$) e formar ligações (nos produtos) libera energia ($-$).`,
            },
            {
              label: r`Somar todas as ligações dos reagentes e produtos com sinal negativo`,
              feedback: r`Não: quebrar e formar têm sinais opostos (um absorve energia e o outro libera).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Uma reação exotérmica tem $\Delta H$ positivo ou negativo?`, r`Libera calor.`, [r`$H$ final menor que o inicial.`], r`Negativo`),
      ex(r`A combustão é exo ou endotérmica?`, r`Esquenta o ambiente.`, [r`Libera calor.`], r`Exotérmica`),
      ex(r`O gelo derretendo é exo ou endotérmico?`, r`Precisa receber calor.`, [r`Absorve calor.`], r`Endotérmico`),
      ex(r`Quanto vale $\Delta H_f$ do $\mathrm{O_2(g)}$?`, r`Substância simples padrão.`, [r`Por definição, zero.`], r`$0$`),
      ex(r`Se $A\rightarrow B$ tem $\Delta H=-50$ kJ, quanto vale para $B\rightarrow A$?`, r`Inverta o sinal.`, [r`$+50$.`], r`$+50$ kJ`),
    ],
    [
      ex(r`$\mathrm{C+O_2\rightarrow CO_2}$ ($-394$) e $\mathrm{CO+\tfrac12O_2\rightarrow CO_2}$ ($-283$). $\Delta H$ de $\mathrm{C+\tfrac12O_2\rightarrow CO}$?`, r`Inverta a segunda.`, [r`$-394+283$.`], r`$-111$ kJ`),
      ex(r`$\Delta H$ de $\mathrm{CH_4+2O_2\rightarrow CO_2+2H_2O(l)}$, com $\Delta H_f$: $\mathrm{CH_4}=-75$, $\mathrm{CO_2}=-394$, $\mathrm{H_2O(l)}=-286$ kJ/mol.`, r`Produtos menos reagentes.`, [r`$(-394-572)-(-75)$.`], r`$-891$ kJ`),
      ex(r`Quanto calor liberam $32$ g de $\mathrm{CH_4}$ queimando ($-891$ kJ/mol)?`, r`$32$ g $=2$ mol.`, [r`$2\cdot891$.`], r`$1782$ kJ`),
      ex(r`$\Delta H$ de $\mathrm{H_2+Cl_2\rightarrow2HCl}$, com energias H–H $436$, Cl–Cl $243$ e H–Cl $432$ kJ/mol.`, r`Quebradas menos formadas.`, [r`$436+243-2\cdot432$.`], r`$-185$ kJ`),
      ex(r`O que acontece com $\Delta H$ ao multiplicar a reação por $2$?`, r`Quantidade em dobro.`, [r`Duas vezes mais reagentes, duas vezes mais calor.`], r`Dobra`),
    ],
    [
      ex(r`$\Delta H$ da combustão do etanol: $\mathrm{C_2H_5OH+3O_2\rightarrow2CO_2+3H_2O(l)}$. ($\Delta H_f$: etanol $-278$, $\mathrm{CO_2}$ $-394$, $\mathrm{H_2O}$ $-286$)`, r`Produtos menos reagentes.`, [r`$(-788-858)-(-278)$.`], r`$-1368$ kJ/mol`),
      ex(r`$200$ g de água aquecem $5\,^\circ\mathrm{C}$. Quanto calor recebeu? ($c=4{,}18$ J/(g·°C))`, r`$q=mc\Delta T$.`, [r`$200\cdot4{,}18\cdot5$.`], r`$4180$ J $=4{,}18$ kJ`),
      ex(r`$\mathrm{N_2+O_2\rightarrow2NO}$ ($+181$) e $\mathrm{2NO+O_2\rightarrow2NO_2}$ ($-114$). $\Delta H$ de $\mathrm{N_2+2O_2\rightarrow2NO_2}$?`, r`Some as duas.`, [r`$181-114$.`], r`$+67$ kJ`),
      ex(r`$\Delta H$ de $\mathrm{CH_4+2O_2\rightarrow CO_2+2H_2O(g)}$ por energias de ligação: C–H $413$, O=O $498$, C=O $799$, O–H $463$.`, r`Conte as ligações.`, [r`Quebradas: $4\cdot413+2\cdot498=2648$. Formadas: $2\cdot799+4\cdot463=3450$.`], r`$-802$ kJ`),
      ex(r`Por que dissolver $\mathrm{NH_4NO_3}$ em água deixa a mistura gelada?`, r`Sinal de $\Delta H$.`, [r`O processo é endotérmico: tira calor da água.`], r`A dissolução é endotérmica`),
    ],
    [
      ex(r`Que massa de etanol ($-1368$ kJ/mol, $46$ g/mol) aquece $1$ kg de água em $50\,^\circ\mathrm{C}$?`, r`Calor necessário primeiro.`, [r`$q=1000\cdot4{,}18\cdot50=209$ kJ.`, r`$\frac{209}{1368}=0{,}153$ mol $\cdot46$.`], r`$\approx7{,}0$ g`),
      ex(r`$\Delta H_f$ do $\mathrm{NH_3}$ por energias de ligação: N≡N $945$, H–H $436$, N–H $391$.`, r`$\tfrac12\mathrm{N_2}+\tfrac32\mathrm{H_2}\rightarrow\mathrm{NH_3}$.`, [r`Quebradas: $472{,}5+654=1126{,}5$. Formadas: $3\cdot391=1173$.`], r`$\approx-46$ kJ/mol`),
      ex(r`Um catalisador muda o $\Delta H$ da reação?`, r`Estado inicial e final.`, [r`Ele só baixa a energia de ativação; os estados inicial e final são os mesmos.`], r`Não`),
      ex(r`Para gases, $\Delta H=\Delta U+\Delta n\,RT$. Na combustão do metano formando água líquida, quanto vale $\Delta n$?`, r`Conte só os mols de gás.`, [r`Gases: reagentes $1+2=3$; produtos $1$ ($\mathrm{CO_2}$).`], r`$\Delta n=-2$`),
      ex(r`Por que lagos e o mar mudam de temperatura mais devagar que a areia?`, r`Calor específico.`, [r`A água tem calor específico alto: precisa de muito calor para variar pouco a temperatura.`], r`Alto calor específico da água`),
    ],
  ],
  moreTopics: [],
};

export const equilibriosFisicos: Lesson = {
  slug: "equilibrios-fisicos",
  title: "Equilíbrios Físicos",
  summary: "Mudanças de estado, pressão de vapor, diagramas de fase e propriedades coligativas.",
  goals: [
    "Relacionar pressão de vapor, ebulição e altitude",
    "Ler diagramas de fase",
    "Usar a lei de Raoult",
    "Calcular efeitos coligativos (ebulioscopia, crioscopia e osmose)",
  ],
  sections: [
    {
      id: "pressao-vapor",
      title: "Pressão de vapor e por que a ebulição muda com a altitude",
      blocks: [
        {
          type: "text",
          text: r`Por que a água de um frasco fechado não evapora inteira, e por que leva mais tempo para cozinhar batatas no alto de uma montanha? Em um recipiente fechado, moléculas mais rápidas escapam do líquido para o vapor (**evaporação**) enquanto moléculas do vapor retornam ao líquido (**condensação**). Quando as duas velocidades se igualam, instala-se um **equilíbrio físico**, e a pressão exercida pelo vapor nesse equilíbrio é a **pressão de vapor ($P_{\text{vap}}$)**.`,
        },
        {
          type: "intuition",
          title: "Força intermolecular segura as moléculas",
          text: r`Quanto **mais fortes** as interações entre as moléculas do líquido, mais difícil escapar da superfície e **menor** é a pressão de vapor. A água, que faz ligações de hidrogênio fortes, tem $P_{\text{vap}}$ bem menor do que o éter na mesma temperatura (por isso o éter evapora muito mais rápido e é mais volátil). Já aumentar a temperatura dá mais energia cinética às moléculas, fazendo $P_{\text{vap}}$ sempre crescer.`,
        },
        {
          type: "formula",
          title: "Condição de ebulição",
          text: r`Um líquido entra em **ebulição** (ferve formando bolhas no interior todo) quando sua pressão de vapor **iguala a pressão externa** ($P_{\text{vap}} = P_{\text{ext}}$). Na montanha, $P_{\text{ext}}$ é menor, então a água ferve abaixo de $100\,^\circ\mathrm{C}$; na panela de pressão, $P_{\text{ext}}$ é maior, então a água ferve acima de $100\,^\circ\mathrm{C}$ e cozinha mais rápido.`,
        },
        {
          type: "formula",
          title: "Equação de Clausius-Clapeyron",
          text: r`$$\ln\frac{P_2}{P_1} = -\frac{\Delta H_{\text{vap}}}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right)$$ Relaciona a pressão de vapor em duas temperaturas diferentes: $P_1, P_2$ estão na mesma unidade de pressão, $T_1, T_2$ são temperaturas absolutas (**sempre em Kelvin**), $\Delta H_{\text{vap}}$ é o calor molar de vaporização (em $\text{J/mol}$) e $R = 8{,}314\text{ J/(mol}\cdot\text{K)}$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Usando Clausius-Clapeyron",
          open: true,
          statement: r`A água ferve a $373\text{ K}$ ($100\,^\circ\mathrm{C}$) sob $1{,}0\text{ atm}$, com $\Delta H_{\text{vap}} = 40{,}7\text{ kJ/mol}$. Estime a pressão de vapor da água a $363\text{ K}$ ($90\,^\circ\mathrm{C}$).`,
          understand: r`Temos $(T_1 = 373\text{ K},\; P_1 = 1{,}0\text{ atm})$ e queremos $P_2$ em $T_2 = 363\text{ K}$. O ponto crítico aqui é compatibilizar as unidades: passar $\Delta H_{\text{vap}}$ de kJ/mol para J/mol porque $R = 8{,}314\text{ J/(mol}\cdot\text{K)}$.`,
          steps: [
            r`**Converta $\Delta H_{\text{vap}}$ para $\text{J/mol}$:** $40{,}7\text{ kJ/mol} = 40\,700\text{ J/mol}$.`,
            r`**Substitua na equação de Clausius-Clapeyron:** $$\ln\frac{P_2}{1{,}0} = -\frac{40\,700}{8{,}314}\left(\frac{1}{363}-\frac{1}{373}\right).$$`,
            r`**Calcule a fração e os parênteses:** $\dfrac{40\,700}{8{,}314} \approx 4895$ e $\dfrac{1}{363}-\dfrac{1}{373} \approx 7{,}39\times 10^{-5}\text{ K}^{-1}$. Multiplicando: $$\ln P_2 \approx -4895 \times 7{,}39\times 10^{-5} \approx -0{,}36.$$`,
            r`**Desfaça o logaritmo natural** ($P_2 = e^{-0{,}36}$): $$P_2 \approx 0{,}70\text{ atm}.$$`,
          ],
          answer: r`$\approx 0{,}70\text{ atm}$`,
          pitfalls: [
            r`Usar $T$ em graus Celsius em vez de Kelvin, ou deixar $\Delta H_{\text{vap}}$ em kJ com $R = 8{,}314\text{ J/(mol}\cdot\text{K)}$ (erro por fator de $1000$).`,
          ],
          takeaway: r`Se $T_2 < T_1$, o termo $\left(\tfrac{1}{T_2}-\tfrac{1}{T_1}\right)$ é positivo e o sinal $-$ garante $\ln(P_2/P_1) < 0$, ou seja, $P_2 < P_1$ (esfriar sempre reduz a pressão de vapor).`,
        },
        {
          type: "checkpoint",
          question: r`No topo do Monte Everest, a pressão atmosférica é cerca de $0{,}33\text{ atm}$. Nesse local, a água pura ferve:`,
          options: [
            {
              label: r`Acima de $100\,^\circ\mathrm{C}$`,
              feedback: r`Ao contrário: $100\,^\circ\mathrm{C}$ é necessário para igualar $1\text{ atm}$. Para igualar uma pressão menor ($0{,}33\text{ atm}$), basta uma temperatura menor.`,
            },
            {
              label: r`Abaixo de $100\,^\circ\mathrm{C}$ (por volta de $70\,^\circ\mathrm{C}$)`,
              correct: true,
              feedback: r`Isso mesmo! Como a pressão externa é baixa, a pressão de vapor da água já a alcança numa temperatura bem menor que $100\,^\circ\mathrm{C}$.`,
            },
            {
              label: r`Exatamente a $100\,^\circ\mathrm{C}$, pois o ponto de ebulição é fixo`,
              feedback: r`$100\,^\circ\mathrm{C}$ é apenas o ponto de ebulição **normal** (a $1\text{ atm}$). A ebulição sempre depende da pressão externa.`,
            },
          ],
        },
      ],
    },
    {
      id: "diagramas",
      title: "Diagramas de fase: lendo o mapa P x T",
      blocks: [
        {
          type: "text",
          text: r`O **diagrama de fases** ($P$ no eixo vertical $\times$ $T$ no eixo horizontal) resume em um único gráfico qual estado físico é mais estável em qualquer combinação de pressão e temperatura, além de mostrar exatamente onde ocorrem fusão, vaporização e sublimação.`,
        },
        {
          type: "list",
          items: [
            r`**Regiões:** pressões altas e temperaturas baixas favorecem o **sólido** (esquerda/cima); pressões baixas e temperaturas altas favorecem o **vapor** (baixo/direita); o **líquido** fica na região intermediária.`,
            r`**Curvas de fronteira:** qualquer ponto sobre uma linha representa equilíbrio entre **duas fases** (ex.: sólido e líquido coexistindo na linha de fusão).`,
            r`**Ponto triplo:** o ponto exato de encontro das três curvas, onde **sólido, líquido e vapor coexistem** ao mesmo tempo.`,
            r`**Ponto crítico:** marca o fim da curva líquido-vapor. Acima da temperatura e pressão críticas, líquido e gás não formam mais menisco nem se distinguem — formam um **fluido supercrítico** (como o $\mathrm{CO_2}$ supercrítico usado para descafeinar café).`,
          ],
        },
        {
          type: "compare",
          title: "Água vs. maioria das substâncias (ex.: CO₂)",
          left: {
            label: "Água (comportamento anômalo)",
            tone: "neutral",
            items: [
              r`A curva sólido-líquido inclina para a **esquerda** (inclinação negativa).`,
              r`Motivo: o gelo é **menos denso** que a água líquida (ocupa mais volume).`,
              r`Consequência: aumentar a pressão sobre o gelo favorece a fase que ocupa menos espaço — ou seja, **derrete o gelo**.`,
            ],
          },
          right: {
            label: "Maioria das substâncias (como o CO₂)",
            tone: "neutral",
            items: [
              r`A curva sólido-líquido inclina para a **direita** (sólido é mais denso que o líquido).`,
              r`No $\mathrm{CO_2}$, o ponto triplo fica a $5{,}1\text{ atm}$, bem acima de $1\text{ atm}$.`,
              r`Consequência: à pressão ambiente ($1\text{ atm}$), o $\mathrm{CO_2}$ líquido não existe — o gelo-seco **sublima** direto de sólido para gás.`,
            ],
          },
        },
        {
          type: "example",
          title: r`Exemplo guiado 2 — Lendo trajetórias no diagrama do $\mathrm{CO_2}$`,
          open: true,
          statement: r`Sabendo que o ponto triplo do $\mathrm{CO_2}$ está a $5{,}1\text{ atm}$ e $-56{,}6\,^\circ\mathrm{C}$, o que acontece ao aquecer $\mathrm{CO_2}$ sólido devagar a $1\text{ atm}$? E se aquecermos a $10\text{ atm}$?`,
          understand: r`No diagrama $P \times T$, aquecer à pressão constante significa caminhar numa **linha horizontal** da esquerda para a direita. A $1\text{ atm}$ estamos abaixo do ponto triplo ($5{,}1\text{ atm}$); a $10\text{ atm}$ estamos acima dele.`,
          steps: [
            r`**A $1\text{ atm}$ (abaixo do ponto triplo):** a linha horizontal cruza apenas a fronteira sólido–vapor, sem passar pela região do líquido. Portanto, o $\mathrm{CO_2}$ sólido passa direto para gás (**sublimação**).`,
            r`**A $10\text{ atm}$ (acima do ponto triplo):** a linha horizontal cruza primeiro a curva sólido–líquido (**fusão**) e, em temperatura maior, cruza a curva líquido–vapor (**ebulição**).`,
          ],
          answer: r`A $1\text{ atm}$ ocorre sublimação; a $10\text{ atm}$ ocorre fusão seguida de ebulição.`,
          takeaway: r`Líquido só existe em pressões **acima** da pressão do ponto triplo (exceto para substâncias anômalas perto da curva, mas a regra da linha horizontal sempre resolve!).`,
        },
        {
          type: "checkpoint",
          question: r`A água possui uma curva de fusão (sólido-líquido) com inclinação negativa no diagrama de fases. Se você pegar gelo a $-1\,^\circ\mathrm{C}$ e $1\text{ atm}$ e aumentar muito a pressão mantendo a temperatura fixa, o que tende a acontecer?`,
          options: [
            {
              label: r`O gelo derrete, formando água líquida`,
              correct: true,
              feedback: r`Exato! Como a água líquida é mais densa (ocupa menos volume) que o gelo, subir na vertical no diagrama a $-1\,^\circ\mathrm{C}$ cruza a curva inclinada para a esquerda e entra na região líquida.`,
            },
            {
              label: r`O gelo sublima direto para vapor`,
              feedback: r`Sublimação ocorre quando diminuímos a pressão (ou aquecemos em pressões muito baixas abaixo do ponto triplo), não ao comprimir.`,
            },
            {
              label: r`Nada muda, porque aumentar a pressão sempre solidifica líquidos`,
              feedback: r`Isso vale para a maioria das substâncias (inclinação positiva), mas a água é a famosa exceção porque o gelo flutua na água líquida.`,
            },
          ],
        },
      ],
    },
    {
      id: "coligativas",
      title: "Propriedades coligativas: o efeito da quantidade de partículas",
      blocks: [
        {
          type: "text",
          text: r`Por que jogam sal nas estradas com neve no inverno, e por que o radiador do carro usa água com aditivo para não ferver tão cedo? Dissolver um **soluto não volátil** altera quatro propriedades do solvente — e o detalhe mais importante é que o tamanho do efeito depende **apenas da quantidade de partículas dissolvidas**, não da identidade química delas.`,
        },
        {
          type: "intuition",
          title: "Partículas no meio do caminho",
          text: r`As partículas de soluto ocupam espaço na superfície do líquido e entre as moléculas do solvente. Isso atrapalha a fuga para o vapor (a pressão de vapor cai e fica mais difícil ferver) e atrapalha a organização em cristal (fica mais difícil congelar, exigindo temperatura ainda menor). Quanto mais partículas estiverem soltas na água, maior o efeito.`,
        },
        {
          type: "formula",
          title: "Fator de van 't Hoff ($i$)",
          text: r`Para contar partículas de verdade, usamos o **fator de van 't Hoff ($i$)**: o número de partículas liberadas por fórmula dissolvida (para dissociação completa). Solutos moleculares que não se quebram em íons (glicose, ureia, sacarose) têm $i = 1$. Já eletrólitos se separam em íons: $\mathrm{NaCl} \to \mathrm{Na^++Cl^-}$ ($i=2$), $\mathrm{CaCl_2} \to \mathrm{Ca^{2+}+2Cl^-}$ ($i=3$), $\mathrm{Al_2(SO_4)_3} \to 2\mathrm{Al^{3+}+3SO_4^{2-}}$ ($i=5$).`,
        },
        {
          type: "list",
          items: [
            r`**Tonoscopia (Lei de Raoult):** $P = x_{\text{solvente}}\,P^\circ$. A pressão de vapor da solução ($P$) cai proporcionalmente à fração molar do solvente ($x_{\text{solvente}} < 1$).`,
            r`**Ebulioscopia (subida da ebulição):** $\Delta T_e = K_e \cdot W \cdot i$, em que $W$ é a **molalidade** (mol/kg de solvente). Para a água, $K_e = 0{,}52\,^\circ\mathrm{C}\cdot\text{kg/mol}$ e $T_e = 100 + \Delta T_e$.`,
            r`**Crioscopia (descida do congelamento):** $\Delta T_c = K_c \cdot W \cdot i$. Para a água, $K_c = 1{,}86\,^\circ\mathrm{C}\cdot\text{kg/mol}$ e $T_c = 0 - \Delta T_c$.`,
            r`**Osmose e pressão osmótica ($\pi$):** $\pi = M \cdot R \cdot T \cdot i$, com $M$ em **mol/L** (molaridade) e $T$ em Kelvin. Na osmose natural, o solvente atravessa a membrana semipermeável do lado **diluído** para o lado **concentrado**; aplicando do lado concentrado uma pressão maior que $\pi$, ocorre a **osmose reversa** (usada para dessalinizar água do mar).`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Calculando a temperatura de congelamento",
          open: true,
          statement: r`A que temperatura congela uma solução aquosa $1{,}0\text{ mol/kg}$ de $\mathrm{NaCl}$? (Dado: $K_c = 1{,}86\,^\circ\mathrm{C}\cdot\text{kg/mol}$.)`,
          understand: r`Como o $\mathrm{NaCl}$ é um sal solúvel (eletrólito forte), cada mol de fórmula se dissocia em $1\text{ mol}$ de $\mathrm{Na^+}$ e $1\text{ mol}$ de $\mathrm{Cl^-}$, dando $i = 2$. Calculamos $\Delta T_c$ e depois **subtraímos** de $0\,^\circ\mathrm{C}$.`,
          steps: [
            r`**Identifique os valores:** $W = 1{,}0\text{ mol/kg}$, $K_c = 1{,}86\,^\circ\mathrm{C}\cdot\text{kg/mol}$ e $i = 2$.`,
            r`**Calcule o abaixamento $\Delta T_c$:** $$\Delta T_c = 1{,}86 \times 1{,}0 \times 2 = 3{,}72\,^\circ\mathrm{C}.$$`,
            r`**Subtraia do ponto de congelamento da água pura ($0\,^\circ\mathrm{C}$):** $$T_c = 0 - 3{,}72 = -3{,}72\,^\circ\mathrm{C}.$$`,
          ],
          answer: r`$-3{,}72\,^\circ\mathrm{C}$`,
          pitfalls: [
            r`Esquecer de multiplicar por $i=2$ (que daria $-1{,}86\,^\circ\mathrm{C}$, o valor da glicose) ou responder $+3{,}72\,^\circ\mathrm{C}$ esquecendo que o congelamento **desce**.`,
          ],
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Pressão osmótica",
          open: false,
          statement: r`Calcule a pressão osmótica de uma solução $0{,}10\text{ mol/L}$ de glicose ($\mathrm{C_6H_{12}O_6}$) a $27\,^\circ\mathrm{C}$. (Dado: $R = 0{,}082\text{ atm}\cdot\text{L/(mol}\cdot\text{K)}$.)`,
          understand: r`A glicose é molecular ($i = 1$). Usamos $\pi = M \cdot R \cdot T \cdot i$, lembrando de converter a temperatura para Kelvin ($27 + 273 = 300\text{ K}$).`,
          steps: [
            r`**Converta $T$ para Kelvin:** $T = 27 + 273 = 300\text{ K}$.`,
            r`**Aplique $\pi = M \cdot R \cdot T \cdot i$:** $$\pi = 0{,}10 \times 0{,}082 \times 300 \times 1 = 2{,}46\text{ atm}.$$`,
          ],
          answer: r`$2{,}46\text{ atm}$`,
          takeaway: r`Na pressão osmótica, use sempre $M$ em mol/L, $T$ em Kelvin e $R = 0{,}082\text{ atm}\cdot\text{L/(mol}\cdot\text{K)}$ se a resposta for em atm.`,
        },
        {
          type: "warning",
          text: r`Repare nas duas réguas de concentração: ebulioscopia e crioscopia usam **molalidade ($W$, mol/kg de solvente)**, enquanto a pressão osmótica usa **molaridade ($M$, mol/L de solução)**!`,
        },
        {
          type: "checkpoint",
          question: r`Comparando soluções aquosas de mesma molalidade ($0{,}5\text{ mol/kg}$) de glicose ($\mathrm{C_6H_{12}O_6}$), $\mathrm{NaCl}$ e $\mathrm{CaCl_2}$, qual delas congela na temperatura mais baixa?`,
          options: [
            {
              label: r`Glicose`,
              feedback: r`A glicose é molecular e não se dissocia ($i=1$), então gera a menor quantidade de partículas e sofre o menor abaixamento.`,
            },
            {
              label: r`$\mathrm{NaCl}$`,
              feedback: r`O $\mathrm{NaCl}$ libera $2$ íons por fórmula ($i=2$), o que é mais que a glicose, mas ainda perde para um sal com $3$ íons.`,
            },
            {
              label: r`$\mathrm{CaCl_2}$`,
              correct: true,
              feedback: r`Exato! Como todas têm a mesma molalidade, ganha quem tiver o maior $i$: o $\mathrm{CaCl_2}$ se dissocia em $1\,\mathrm{Ca^{2+}} + 2\,\mathrm{Cl^-}$ ($i=3$), triplicando o abaixamento $\Delta T_c$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Quando um líquido ferve?`, r`Compare duas pressões.`, [r`Pressão de vapor igual à pressão externa.`], r`Quando a pressão de vapor iguala a externa`),
      ex(r`Na montanha, a água ferve acima ou abaixo de $100\,^\circ\mathrm{C}$?`, r`Pressão atmosférica menor.`, [r`Atinge a pressão externa com menos temperatura.`], r`Abaixo`),
      ex(r`Por que a panela de pressão cozinha mais rápido?`, r`Pressão maior.`, [r`A água ferve acima de $100\,^\circ\mathrm{C}$.`], r`A temperatura de ebulição sobe`),
      ex(r`O que é o ponto triplo?`, r`Três fases.`, [r`Condição de $P$ e $T$ em que sólido, líquido e vapor coexistem.`], r`Coexistência das três fases`),
      ex(r`Dê um exemplo de sublimação no dia a dia.`, r`Sólido virando gás.`, [r`Gelo-seco ou naftalina.`], r`Gelo-seco ($\mathrm{CO_2}$ sólido)`),
    ],
    [
      ex(r`Solvente com fração molar $0{,}9$ e $P^\circ=100$ mmHg. Pressão de vapor da solução?`, r`Raoult.`, [r`$0{,}9\cdot100$.`], r`$90$ mmHg`),
      ex(r`Onde congela uma solução $1$ mol/kg de $\mathrm{NaCl}$? ($K_c=1{,}86$)`, r`$i=2$.`, [r`$\Delta T=1{,}86\cdot1\cdot2=3{,}72$.`], r`$-3{,}72\,^\circ\mathrm{C}$`),
      ex(r`Onde ferve uma solução $0{,}5$ mol/kg de glicose? ($K_e=0{,}52$)`, r`$i=1$.`, [r`$\Delta T=0{,}26$.`], r`$100{,}26\,^\circ\mathrm{C}$`),
      ex(r`Pressão osmótica da glicose $0{,}1$ mol/L a $300$ K. ($R=0{,}082$)`, r`$\pi=MRTi$.`, [r`$0{,}1\cdot0{,}082\cdot300$.`], r`$2{,}46$ atm`),
      ex(r`Qual abaixa mais o ponto de congelamento: $\mathrm{NaCl}$ ou $\mathrm{CaCl_2}$, ambos $1$ mol/kg?`, r`Número de partículas.`, [r`$i=2$ contra $i=3$.`], r`$\mathrm{CaCl_2}$`),
    ],
    [
      ex(r`A água ferve a $373$ K a $1$ atm, com $\Delta H_{vap}=40{,}7$ kJ/mol. Pressão de vapor a $363$ K?`, r`Clausius-Clapeyron.`, [r`$\ln P_2=-\frac{40\,700}{8{,}314}\left(\frac1{363}-\frac1{373}\right)\approx-4895\cdot7{,}39\times10^{-5}\approx-0{,}36$.`], r`$\approx0{,}70$ atm`),
      ex(r`Por que, para a água, aumentar a pressão pode derreter o gelo?`, r`Densidades.`, [r`O líquido é mais denso; pressão favorece a fase que ocupa menos volume.`], r`A linha sólido-líquido tem inclinação negativa`),
      ex(r`$10$ g de um soluto em $100$ g de água abaixam o congelamento em $0{,}93\,^\circ\mathrm{C}$ ($i=1$). Massa molar?`, r`Ache a molalidade primeiro.`, [r`$W=\frac{0{,}93}{1{,}86}=0{,}5$ mol/kg: $0{,}05$ mol em $0{,}1$ kg.`, r`$\frac{10}{0{,}05}$.`], r`$200$ g/mol`),
      ex(r`O soro fisiológico tem $0{,}9\%$ de $\mathrm{NaCl}$ ($\approx0{,}154$ mol/L). Qual a concentração de partículas?`, r`$i=2$.`, [r`$2\cdot0{,}154$.`], r`$\approx0{,}31$ mol/L de partículas (isotônico com o sangue)`),
      ex(r`Entre água, etanol e éter, qual evapora mais rápido? Por quê?`, r`Interações mais fracas, maior pressão de vapor.`, [r`O éter não faz ligação de hidrogênio entre suas moléculas.`], r`Éter`),
    ],
    [
      ex(r`Como funciona a dessalinização por osmose reversa?`, r`Pressão maior que $\pi$.`, [r`Aplica-se do lado salgado uma pressão maior que a osmótica: a água pura atravessa no sentido contrário.`], r`Pressão maior que a pressão osmótica`),
      ex(r`Mistura ideal de benzeno ($P^\circ=100$) e tolueno ($P^\circ=30$), com $x_{benzeno}=0{,}5$. Pressão total e fração de benzeno no vapor?`, r`Raoult para cada um.`, [r`$P=50+15=65$.`, r`$y=\frac{50}{65}$.`], r`$65$; $y\approx0{,}77$ (o vapor é mais rico no mais volátil)`),
      ex(r`O que é um fluido supercrítico?`, r`Além do ponto crítico.`, [r`Acima da temperatura e pressão críticas, não há distinção entre líquido e gás.`], r`Fase única além do ponto crítico (ex.: $\mathrm{CO_2}$ supercrítico para descafeinar)`),
      ex(r`Qual o fator $i$ do $\mathrm{Al_2(SO_4)_3}$?`, r`Conte os íons.`, [r`$2\,\mathrm{Al^{3+}}+3\,\mathrm{SO_4^{2-}}$.`], r`$5$`),
      ex(r`Por que se joga sal nas estradas no inverno?`, r`Crioscopia.`, [r`A água salgada congela abaixo de $0\,^\circ\mathrm{C}$.`], r`O sal abaixa o ponto de congelamento`),
    ],
  ],
  moreTopics: [],
};

export const cineticaQuimica: Lesson = {
  slug: "cinetica-quimica",
  title: "Cinética Química",
  summary: "Velocidade de reação, fatores que a afetam, lei de velocidade, meia-vida e Arrhenius.",
  goals: [
    "Calcular velocidades médias",
    "Explicar os fatores que aceleram uma reação",
    "Determinar a lei de velocidade a partir de dados",
    "Usar a meia-vida e a equação de Arrhenius",
  ],
  sections: [
    {
      id: "velocidade",
      title: "Velocidade de reação e teoria das colisões",
      blocks: [
        {
          type: "text",
          text: r`A termoquímica diz se uma reação libera ou absorve calor, mas não diz **quão rápido** ela acontece — a conversão de diamante em grafite é espontânea, mas leva milhões de anos para ser percebida. A **Cinética Química** estuda a rapidez das transformações e mostra como podemos acelerar uma reação industrial ou retardar o apodrecimento dos alimentos.`,
        },
        {
          type: "formula",
          title: "Velocidade média de consumo ou formação",
          text: r`$$v = \frac{|\Delta[\ ]|}{\Delta t} \quad (\text{em }\text{mol/(L}\cdot\text{s)})$$ Mede o quanto a concentração molar ($[\ ]$) varia em um intervalo de tempo $\Delta t$. Para comparar substâncias diferentes de uma mesma equação balanceada ($a\mathrm{A}+b\mathrm{B}\to c\mathrm{C}$), divida cada velocidade pelo seu coeficiente estequiométrico: $$v_{\text{reação}} = \frac{v_A}{a} = \frac{v_B}{b} = \frac{v_C}{c}.$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Relacionando velocidades pela estequiometria",
          open: true,
          statement: r`Na síntese da amônia, $\mathrm{N_2(g) + 3H_2(g) \to 2NH_3(g)}$, o gás hidrogênio ($\mathrm{H_2}$) é consumido a uma taxa de $0{,}60\text{ mol/(L}\cdot\text{s)}$. Qual é a velocidade de formação da amônia ($\mathrm{NH_3}$)?`,
          understand: r`Para cada $3\text{ mols}$ de $\mathrm{H_2}$ consumidos, formam-se $2\text{ mols}$ de $\mathrm{NH_3}$. Por isso não são iguais: usamos a igualdade com os coeficientes estequiométricos.`,
          steps: [
            r`**Monte a proporção com os coeficientes** ($3$ para $\mathrm{H_2}$ e $2$ para $\mathrm{NH_3}$): $$\frac{v_{\mathrm{H_2}}}{3} = \frac{v_{\mathrm{NH_3}}}{2}.$$`,
            r`**Substitua $v_{\mathrm{H_2}} = 0{,}60$ e isole $v_{\mathrm{NH_3}}$:** $$\frac{0{,}60}{3} = \frac{v_{\mathrm{NH_3}}}{2} \;\Longrightarrow\; 0{,}20 = \frac{v_{\mathrm{NH_3}}}{2} \;\Longrightarrow\; v_{\mathrm{NH_3}} = 0{,}40\text{ mol/(L}\cdot\text{s)}.$$`,
          ],
          answer: r`$0{,}40\text{ mol/(L}\cdot\text{s)}$`,
          takeaway: r`A velocidade média de reação ($0{,}20\text{ mol/(L}\cdot\text{s)}$) é única; a velocidade de cada substância é essa taxa multiplicada pelo respectivo coeficiente.`,
        },
        {
          type: "intuition",
          title: "Teoria das colisões: encostar não basta",
          text: r`Para que reagentes virem produtos, suas moléculas precisam colidir atendendo a **duas exigências ao mesmo tempo**: ter **orientação adequada** (bater no ângulo certo para que as ligações novas se formem) e ter energia mínima suficiente para vencer a barreira inicial — a **energia de ativação ($E_a$)**. Por isso apenas uma pequena fração das colisões resulta em reação.`,
        },
        {
          type: "list",
          items: [
            r`**Temperatura:** aumentar a temperatura faz as moléculas se moverem mais rápido e eleva muito a fração de colisões com energia acima de $E_a$ (regra prática: subir $10\,^\circ\mathrm{C}$ costuma dobrar a velocidade).`,
            r`**Concentração (ou pressão em gases):** mais partículas no mesmo volume significa mais choques por segundo.`,
            r`**Superfície de contato:** triturar um sólido em pó expõe muito mais átomos na superfície do que deixá-lo em barra, multiplicando os choques.`,
            r`**Catalisador:** abre um caminho alternativo de reação com **$E_a$ menor**, sem ser consumido no balanço global.`,
          ],
        },
        {
          type: "warning",
          text: r`Armadilha clássica de prova: o **catalisador NÃO muda o $\Delta H$** da reação e **NÃO aumenta o rendimento no equilíbrio**. Ele baixa a barreira de energia ($E_a$) tanto para a ida quanto para a volta na mesma medida, apenas fazendo o sistema chegar mais depressa ao mesmo estado final.`,
        },
        {
          type: "checkpoint",
          question: r`Ao adicionar um catalisador adequado a uma reação química, o que muda?`,
          options: [
            {
              label: r`O $\Delta H$ fica mais negativo, liberando mais calor`,
              feedback: r`Errado: os estados inicial e final (entalpias de reagentes e produtos) são os mesmos, então o $\Delta H$ não muda.`,
            },
            {
              label: r`A energia de ativação ($E_a$) diminui, acelerando a reação`,
              correct: true,
              feedback: r`Exato! O catalisador cria um mecanismo alternativo com barreira de energia menor, aumentando o número de colisões eficazes.`,
            },
            {
              label: r`O rendimento máximo de produto no equilíbrio aumenta`,
              feedback: r`Não: o catalisador acelera a reação direta e a inversa igualmente, então o equilíbrio é atingido mais rápido, mas com a mesma composição final.`,
            },
          ],
        },
      ],
    },
    {
      id: "lei",
      title: "Lei de velocidade: como a concentração afeta a rapidez",
      blocks: [
        {
          type: "text",
          text: r`Dobrar a concentração de um reagente nem sempre dobra a velocidade da reação: às vezes a velocidade quadruplica, às vezes nem muda! Quem descreve exatamente essa dependência é a **lei de velocidade**.`,
        },
        {
          type: "formula",
          title: "Lei de velocidade",
          text: r`$$v = k\,[A]^a\,[B]^b$$ Aqui, $k$ é a **constante de velocidade** (depende da temperatura e de catalisador, mas não das concentrações), enquanto os expoentes $a$ e $b$ são as **ordens parciais** em relação a $A$ e $B$. A soma $a + b$ é a **ordem global** da reação.`,
        },
        {
          type: "compare",
          title: "Como achar os expoentes $a$ e $b$ sem cair em pegadinha",
          left: {
            label: "Pelo experimento (sempre funciona)",
            tone: "good",
            items: [
              r`Os expoentes $a$ e $b$ são determinados **experimentalmente**, medindo como $v$ muda ao variar uma concentração por vez.`,
              r`Se dobrar $[A]$ não altera $v$, a ordem é $0$ ($[A]^0 = 1$).`,
            ],
          },
          right: {
            label: "Copiar os coeficientes da equação",
            tone: "bad",
            items: [
              r`**Proibido** em reações globais com várias etapas!`,
              r`Os expoentes só coincidem com os coeficientes quando o enunciado diz explicitamente que a reação é **elementar** (ocorre em uma única etapa).`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Roteiro para extrair a lei de velocidade de uma tabela de dados",
          steps: [
            r`**Escolha dois experimentos em que só $[A]$ mude** (e $[B]$ fique constante).`,
            r`**Calcule os fatores de multiplicação:** por quanto $[A]$ foi multiplicada ($f = [A]_2/[A]_1$) e por quanto $v$ foi multiplicada ($r = v_2/v_1$).`,
            r`**Resolva $f^a = r$:** por exemplo, se $[A]$ dobrou ($f=2$) e $v$ quadruplicou ($r=4$), então $2^a = 4 \Rightarrow a = 2$.`,
            r`**Repita para $[B]$** (pegando dois experimentos em que $[A]$ fique constante) e, por último, substitua qualquer linha da tabela em $v = k[A]^a[B]^b$ para achar $k$ e sua unidade.`,
          ],
        },
        {
          type: "example",
          title: r`Exemplo guiado 2 — Achando ordens e a constante $k$ numa tabela`,
          open: true,
          statement: r`Para a reação $\mathrm{A + B \to produtos}$, obtiveram-se os dados:
• Exp. 1: $[A] = 0{,}1\text{ mol/L}$, $[B] = 0{,}1\text{ mol/L}$, $v = 0{,}002\text{ mol/(L}\cdot\text{s)}$
• Exp. 2: $[A] = 0{,}2\text{ mol/L}$, $[B] = 0{,}1\text{ mol/L}$, $v = 0{,}004\text{ mol/(L}\cdot\text{s)}$
• Exp. 3: $[A] = 0{,}2\text{ mol/L}$, $[B] = 0{,}2\text{ mol/L}$, $v = 0{,}016\text{ mol/(L}\cdot\text{s)}$
Determine a lei de velocidade e o valor de $k$.`,
          understand: r`Comparamos pares de experimentos mantendo uma das concentrações fixa para isolar o efeito de cada reagente, e depois usamos uma linha qualquer para calcular $k$.`,
          steps: [
            r`**Ache a ordem de $A$ (comparando Exp. 1 e Exp. 2):** $[B]$ ficou fixa em $0{,}1$. Quando $[A]$ dobrou ($0{,}1 \to 0{,}2$), a velocidade também dobrou ($0{,}002 \to 0{,}004$). Logo: $$2^a = 2 \Rightarrow a = 1.$$`,
            r`**Ache a ordem de $B$ (comparando Exp. 2 e Exp. 3):** $[A]$ ficou fixa em $0{,}2$. Quando $[B]$ dobrou ($0{,}1 \to 0{,}2$), a velocidade quadruplicou ($0{,}004 \to 0{,}016$). Logo: $$2^b = 4 \Rightarrow b = 2.$$`,
            r`**Escreva a lei:** $v = k[A]^1[B]^2$ (ordem global $1 + 2 = 3$).`,
            r`**Calcule $k$ usando o Exp. 1:** $$k = \frac{v}{[A][B]^2} = \frac{0{,}002}{0{,}1 \cdot (0{,}1)^2} = \frac{0{,}002}{0{,}001} = 2\text{ L}^2/(\text{mol}^2\cdot\text{s}).$$`,
          ],
          answer: r`$v = k[A][B]^2$ com $k = 2\text{ L}^2/(\text{mol}^2\cdot\text{s})$`,
          takeaway: r`A unidade de $k$ se ajusta à ordem global para que $v$ saia sempre em $\text{mol/(L}\cdot\text{s)}$.`,
        },
        {
          type: "text",
          text: r`Quando uma reação ocorre em **várias etapas (mecanismo)**, ela é como um pedágio com várias cancelas em série: quem limita o fluxo de carros é o gargalo. Por isso, a velocidade global é determinada pela **etapa lenta** (a etapa determinante da velocidade). Como cada etapa isolada de um mecanismo é elementar, a lei de velocidade da reação global coincide com a lei da **etapa lenta** (desde que nela não apareçam intermediários instáveis).`,
        },
        {
          type: "checkpoint",
          question: r`Para a reação $\mathrm{2NO_2 + F_2 \to 2NO_2F}$, o mecanismo proposto tem duas etapas:
(1) $\mathrm{NO_2 + F_2 \to NO_2F + F}$ (lenta)
(2) $\mathrm{NO_2 + F \to NO_2F}$ (rápida)
Qual é a lei de velocidade prevista por esse mecanismo?`,
          options: [
            {
              label: r`$v = k[\mathrm{NO_2}]^2[\mathrm{F_2}]$`,
              feedback: r`Cuidado! Você copiou os coeficientes da equação global, mas a reação não ocorre em uma etapa só.`,
            },
            {
              label: r`$v = k[\mathrm{NO_2}][\mathrm{F_2}]$`,
              correct: true,
              feedback: r`Exato! Quem manda na velocidade é a etapa lenta (1), que é elementar e envolve $1\text{ mol}$ de $\mathrm{NO_2}$ e $1\text{ mol}$ de $\mathrm{F_2}$.`,
            },
            {
              label: r`$v = k[\mathrm{NO_2}][\mathrm{F}]$`,
              feedback: r`Essa seria a velocidade da etapa rápida (2). Quem limita a velocidade global é sempre o gargalo: a etapa lenta.`,
            },
          ],
        },
      ],
    },
    {
      id: "meia-vida",
      title: "Meia-vida (1ª ordem) e Equação de Arrhenius",
      blocks: [
        {
          type: "text",
          text: r`Duas perguntas clássicas fecham a cinética: quanto tempo leva para metade de um medicamento ou isótopo radioativo desaparecer? E de que forma a temperatura controla exatamente a constante $k$?`,
        },
        {
          type: "formula",
          title: "Decaimento de primeira ordem e meia-vida",
          text: r`$$[A] = [A]_0\,e^{-kt} \qquad\text{e}\qquad t_{1/2} = \frac{\ln 2}{k} \approx \frac{0{,}693}{k}$$ Em reações de **primeira ordem** ($v = k[A]$), a **meia-vida ($t_{1/2}$)** — tempo para a concentração cair pela metade — é **constante** e não depende de quanto havia no início. Depois de $n$ meias-vidas ($t = n \cdot t_{1/2}$), resta apenas $\left(\dfrac{1}{2}\right)^n$ da quantidade inicial: $$[A] = [A]_0 \left(\frac{1}{2}\right)^n.$$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Contando meias-vidas na prática",
          open: true,
          statement: r`Um fármaco é eliminado do organismo por cinética de primeira ordem com meia-vida de $4\text{ horas}$. Se um paciente recebe $80\text{ mg}$, quanto resta após $12\text{ horas}$?`,
          understand: r`Como $12\text{ h}$ é um múltiplo exato de $4\text{ h}$, nem precisamos usar logaritmo ou exponencial: basta contar quantas meias-vidas se passaram e dividir por $2$ esse número de vezes.`,
          steps: [
            r`**Conte o número de meias-vidas:** $$n = \frac{12\text{ h}}{4\text{ h}} = 3\text{ meias-vidas}.$$`,
            r`**Divida a massa inicial por $2$ três vezes seguidas** ($80 \to 40 \to 20 \to 10$): $$m = 80 \cdot \left(\frac{1}{2}\right)^3 = \frac{80}{8} = 10\text{ mg}.$$`,
          ],
          answer: r`$10\text{ mg}$`,
          takeaway: r`Se o tempo não for múltiplo exato de $t_{1/2}$, ache $k = \dfrac{0{,}693}{t_{1/2}}$ e use $[A] = [A]_0\,e^{-kt}$ (ou $\left(\tfrac{1}{2}\right)^n = \text{fração restante}$ com logaritmos).`,
        },
        {
          type: "formula",
          title: r`Equação de Arrhenius (efeito da temperatura em $k$)`,
          text: r`$$k = A\,e^{-E_a/(RT)} \qquad\text{e}\qquad \ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$$ Aqui, $A$ é o fator de frequência/orientação das colisões, $E_a$ é a energia de ativação (em $\text{J/mol}$), $R = 8{,}314\text{ J/(mol}\cdot\text{K)}$ e $T_1, T_2$ são as temperaturas **em Kelvin**. Repare no expoente negativo $-E_a/(RT)$: quanto maior a temperatura $T$ (ou menor a barreira $E_a$), maior fica a constante $k$.`,
        },
        {
          type: "example",
          title: r`Tente você antes de abrir — Estimando $E_a$ pela equação de Arrhenius`,
          open: false,
          statement: r`A constante de velocidade $k$ de uma reação dobra quando a temperatura sobe de $300\text{ K}$ para $310\text{ K}$. Estime a energia de ativação $E_a$ em kJ/mol. (Dado: $\ln 2 \approx 0{,}693$ e $R = 8{,}314\text{ J/(mol}\cdot\text{K)}$.)`,
          understand: r`Se $k$ dobra, então $\dfrac{k_2}{k_1} = 2$. Substituímos $T_1 = 300\text{ K}$ e $T_2 = 310\text{ K}$ na forma de dois pontos da equação de Arrhenius para isolar $E_a$ em J/mol e depois dividir por $1000$.`,
          steps: [
            r`**Calcule a diferença dos inversos de temperatura:** $$\frac{1}{300} - \frac{1}{310} = \frac{310 - 300}{300 \times 310} = \frac{10}{93\,000} \approx 1{,}075 \times 10^{-4}\text{ K}^{-1}.$$`,
            r`**Substitua na equação de Arrhenius:** $$\ln 2 = \frac{E_a}{8{,}314}\left(1{,}075 \times 10^{-4}\right) \;\Longrightarrow\; 0{,}693 = \frac{E_a \cdot 1{,}075 \times 10^{-4}}{8{,}314}.$$`,
            r`**Isole $E_a$ e converta para kJ/mol:** $$E_a \approx \frac{0{,}693 \times 8{,}314}{1{,}075 \times 10^{-4}} \approx 53\,600\text{ J/mol} \approx 53{,}6\text{ kJ/mol}.$$`,
          ],
          answer: r`$\approx 53{,}6\text{ kJ/mol}$`,
          pitfalls: [
            r`Trocar a ordem de $\left(\tfrac{1}{T_1} - \tfrac{1}{T_2}\right)$ e achar $E_a$ negativo (energia de ativação é sempre positiva!).`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Uma reação de primeira ordem tem meia-vida de $10\text{ min}$. Começando com $[A]_0 = 1{,}0\text{ mol/L}$, quanto tempo leva para a concentração cair até $0{,}25\text{ mol/L}$?`,
          options: [
            {
              label: r`$10\text{ min}$`,
              feedback: r`Em $10\text{ min}$ (1 meia-vida), a concentração cai pela metade: de $1{,}0$ para $0{,}5\text{ mol/L}$.`,
            },
            {
              label: r`$20\text{ min}$`,
              correct: true,
              feedback: r`Certo! De $1{,}0$ para $0{,}5$ passa $1$ meia-vida ($10\text{ min}$), e de $0{,}5$ para $0{,}25$ passa outra ($+10\text{ min}$), totalizando $20\text{ min}$.`,
            },
            {
              label: r`$40\text{ min}$`,
              feedback: r`Cuidado: $0{,}25 = \dfrac{1}{4} = \left(\dfrac{1}{2}\right)^2$, são $2$ meias-vidas ($2\times 10 = 20\text{ min}$), não $4$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Qual a unidade de velocidade de reação?`, r`Concentração por tempo.`, [r`mol/L por segundo.`], r`mol/(L·s)`),
      ex(r`Cite quatro fatores que aceleram uma reação.`, r`Colisões e energia.`, [r`Temperatura, concentração, superfície de contato e catalisador.`], r`Temperatura, concentração, superfície, catalisador`),
      ex(r`Como age um catalisador?`, r`Caminho alternativo.`, [r`Diminui a energia de ativação.`], r`Baixa a $E_a$`),
      ex(r`Em $v=k[A]^2$, qual a ordem?`, r`Expoente.`, [r`$2$.`], r`Segunda ordem`),
      ex(r`O que significa uma reação de ordem zero?`, r`$v=k$.`, [r`A velocidade não depende da concentração.`], r`Velocidade constante`),
    ],
    [
      ex(r`$[A]$ cai de $1{,}0$ para $0{,}6$ mol/L em $20$ s. Velocidade média?`, r`$\frac{|\Delta[A]|}{\Delta t}$.`, [r`$\frac{0{,}4}{20}$.`], r`$0{,}02$ mol/(L·s)`),
      ex(r`Reação de $2^a$ ordem em $A$: dobrando $[A]$, o que acontece com $v$?`, r`$2^2$.`, [r`$4$.`], r`Quadruplica`),
      ex(r`Dobrar $[A]$ dobra $v$; dobrar $[B]$ quadruplica. Lei de velocidade?`, r`Expoentes.`, [r`$a=1$, $b=2$.`], r`$v=k[A][B]^2$`),
      ex(r`Primeira ordem com $k=0{,}0693$ s$^{-1}$. Meia-vida?`, r`$\frac{0{,}693}{k}$.`, [r`$\frac{0{,}693}{0{,}0693}$.`], r`$10$ s`),
      ex(r`Que fração sobra depois de $3$ meias-vidas?`, r`$\left(\frac12\right)^3$.`, [r`$\frac18$.`], r`$\frac18$`),
    ],
    [
      ex(r`$v=k[A][B]^2$, com $v=0{,}004$ mol/(L·s) quando $[A]=0{,}2$ e $[B]=0{,}1$. Calcule $k$.`, r`Isole $k$.`, [r`$k=\frac{0{,}004}{0{,}2\cdot0{,}01}$.`], r`$2$ L²/(mol²·s)`),
      ex(r`Primeira ordem, $[A]_0=1$ mol/L, $k=0{,}1$ min$^{-1}$. Quanto resta em $10$ min?`, r`$[A]_0e^{-kt}$.`, [r`$e^{-1}$.`], r`$\approx0{,}368$ mol/L`),
      ex(r`Pela regra de "$+10\,^\circ\mathrm{C}$ dobra", quanto mais rápida fica uma reação de $20$ para $50\,^\circ\mathrm{C}$?`, r`Três aumentos de $10$.`, [r`$2^3$.`], r`$8$ vezes`),
      ex(r`Lei de velocidade da reação elementar $\mathrm{2NO+O_2\rightarrow2NO_2}$.`, r`Elementar: ordens = coeficientes.`, [r`Expoentes $2$ e $1$.`], r`$v=k[\mathrm{NO}]^2[\mathrm{O_2}]$`),
      ex(r`Num mecanismo, qual etapa determina a velocidade?`, r`Gargalo.`, [r`A mais lenta.`], r`A etapa lenta`),
    ],
    [
      ex(r`$k$ dobra de $300$ para $310$ K. Estime $E_a$. ($R=8{,}314$)`, r`Arrhenius com dois pontos.`, [r`$\ln2=\frac{E_a}{8{,}314}\left(\frac1{300}-\frac1{310}\right)=\frac{E_a}{8{,}314}\cdot1{,}075\times10^{-4}$.`], r`$\approx53{,}6$ kJ/mol`),
      ex(r`Primeira ordem com $t_{1/2}=10$ min. Quanto tempo até restar $10\%$?`, r`$\left(\frac12\right)^n=0{,}1$.`, [r`$n=\log_210\approx3{,}32$ meias-vidas.`], r`$\approx33$ min`),
      ex(r`O catalisador muda o rendimento no equilíbrio?`, r`Acelera ida e volta.`, [r`Diminui a $E_a$ dos dois sentidos igualmente: só chega mais rápido ao mesmo equilíbrio.`], r`Não`),
      ex(r`Dados: exp. 1 $[A]=0{,}1$, $[B]=0{,}1$, $v=0{,}01$; exp. 2 $[A]=0{,}2$, $[B]=0{,}1$, $v=0{,}04$; exp. 3 $[A]=0{,}1$, $[B]=0{,}2$, $v=0{,}01$. Lei de velocidade?`, r`Varie um de cada vez.`, [r`$A$ dobra e $v$ quadruplica: ordem $2$. $B$ dobra e $v$ não muda: ordem $0$.`], r`$v=k[A]^2$`),
      ex(r`Por que nem toda colisão gera reação?`, r`Duas exigências.`, [r`É preciso energia mínima ($E_a$) e orientação adequada.`], r`Falta energia ou orientação`),
    ],
  ],
  moreTopics: [],
};
