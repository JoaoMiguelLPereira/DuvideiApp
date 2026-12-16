import type { Lesson } from "../types";

const r = String.raw;

export const gradiente: Lesson = {
  slug: "gradiente-e-otimizacao",
  title: "Gradiente e otimização",
  summary: "Derivada direcional, plano tangente, máximos e mínimos e multiplicadores de Lagrange.",
  goals: [
    "Calcular gradiente e derivada direcional",
    "Achar planos tangentes e aproximações lineares",
    "Classificar pontos críticos",
    "Otimizar com restrição usando Lagrange",
  ],
  sections: [
    {
      id: "visao-geral",
      title: "O mapa completo: subindo uma montanha",
      blocks: [
        {
          type: "text",
          text: r`Em Cálculo 1, a derivada $f'(x)$ respondia a tudo sobre uma curva: para onde ela sobe, qual é a reta tangente e onde estão os picos e vales. Quando passamos para duas variáveis, o gráfico $z = f(x,y)$ vira uma **superfície** — pense nela como o relevo de uma montanha, onde $(x,y)$ é sua posição no mapa e $f(x,y)$ é a altitude.`,
        },
        {
          type: "intuition",
          title: "As quatro perguntas desta aula",
          text: r`Em uma montanha, você não pode só andar para "frente" ou para "trás" — existem infinitas direções. Esta aula organiza todas as ferramentas para responder a quatro perguntas práticas sobre o terreno:`,
        },
        {
          type: "list",
          items: [
            r`**Para que lado sobe mais rápido (e quanto sobe em qualquer direção)?** É o **gradiente** e a **derivada direcional**.`,
            r`**Como é o terreno dando um zoom bem de perto?** É o **plano tangente** (que também serve como **aproximação linear**).`,
            r`**Onde ficam os picos, os fundos de vale e as selas?** São os **máximos e mínimos** via pontos críticos.`,
            r`**E se você tiver que caminhar preso a uma trilha?** São os **multiplicadores de Lagrange**.`,
          ],
        },
      ],
    },
    {
      id: "gradiente",
      title: "Gradiente e derivada direcional",
      blocks: [
        {
          type: "text",
          text: r`Você já sabe calcular as derivadas parciais $f_x$ (taxa de subida andando só na direção do eixo $x$) e $f_y$ (taxa de subida andando só na direção do eixo $y$). O **vetor gradiente** junta essas duas informações em um único pacote.`,
        },
        {
          type: "formula",
          title: "Vetor gradiente",
          text: r`$$\nabla f(x,y) = \left(\frac{\partial f}{\partial x},\,\frac{\partial f}{\partial y}\right) = (f_x, f_y)$$ Para três variáveis, a ideia é idêntica: $\nabla f(x,y,z) = (f_x, f_y, f_z)$.`,
        },
        {
          type: "intuition",
          title: "Os três superpoderes geométricos do gradiente",
          text: r`Em qualquer ponto $(a,b)$ onde $\nabla f(a,b) \ne \mathbf 0$, esse vetor funciona como uma bússola completa do relevo de $f$:`,
        },
        {
          type: "list",
          items: [
            r`**Direção de maior subida:** $\nabla f(a,b)$ aponta exatamente para onde a função cresce mais rápido (e $-\nabla f(a,b)$ aponta para onde ela cai mais rápido).`,
            r`**Taxa máxima de crescimento:** o comprimento do vetor, $\|\nabla f(a,b)\| = \sqrt{f_x(a,b)^2 + f_y(a,b)^2}$, é justamente o valor dessa inclinação máxima.`,
            r`**Perpendicular às curvas de nível:** $\nabla f(a,b)$ forma $90^\circ$ com a curva de nível $f(x,y)=c$ que passa por $(a,b)$. Ao longo da curva de nível a altitude não muda, então a subida mais íngreme precisa ser perpendicular a ela.`,
          ],
        },
        {
          type: "text",
          text: r`Agora, e se você não quiser ir na direção de maior subida, mas sim saber o quanto $f$ sobe (ou desce) ao dar um passo em uma direção **qualquer** dada por um vetor $\mathbf u$? Para isso existe a **derivada direcional**.`,
        },
        {
          type: "formula",
          title: "Derivada direcional (com u unitário)",
          text: r`$$D_{\mathbf u}f(a,b) = \nabla f(a,b) \cdot \mathbf u = f_x(a,b)\,u_1 + f_y(a,b)\,u_2$$ onde $\mathbf u = (u_1, u_2)$ **obrigatoriamente tem módulo 1**, isto é, $\|\mathbf u\| = \sqrt{u_1^2 + u_2^2} = 1$.`,
        },
        {
          type: "warning",
          text: r`**Armadilha número 1 de prova:** a fórmula $D_{\mathbf u}f = \nabla f \cdot \mathbf u$ **só vale se $\mathbf u$ for unitário!** Se o enunciado disser *"na direção do vetor $\mathbf v = (3,4)$"*, esse vetor tem comprimento $5$, não $1$. Sem dividir pelo módulo antes, sua resposta sai multiplicada por $5$ (errada).`,
        },
        {
          type: "recipe",
          title: "Roteiro para calcular a derivada direcional sem errar",
          steps: [
            r`**Ache o gradiente no ponto:** calcule $f_x$ e $f_y$, substitua as coordenadas do ponto $(a,b)$ e monte $\nabla f(a,b)$.`,
            r`**Garanta que a direção é unitária:** se derem um vetor $\mathbf v$, calcule $\|\mathbf v\| = \sqrt{v_1^2+v_2^2}$ e faça $\mathbf u = \dfrac{\mathbf v}{\|\mathbf v\|}$. (Se derem um ângulo $\theta$, use $\mathbf u = (\cos\theta,\sen\theta)$, que já tem tamanho $1$.)`,
            r`**Faça o produto escalar:** calcule $\nabla f(a,b)\cdot \mathbf u$. Se der positivo, $f$ está subindo nessa direção; se der negativo, está descendo.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Derivada direcional em uma direção dada",
          open: true,
          statement: r`Ache a derivada direcional de $f(x,y)=x^2+3xy$ no ponto $(1,2)$, na direção do vetor $\mathbf v=(3,4)$.`,
          understand: r`Queremos a taxa de variação de $f$ em $(1,2)$ ao andar na direção de $(3,4)$. Precisamos montar $\nabla f(1,2)$, transformar $\mathbf v=(3,4)$ em um vetor unitário $\mathbf u$ e depois fazer $\nabla f \cdot \mathbf u$.`,
          steps: [
            r`**Calcule as derivadas parciais e avalie em $(1,2)$:**
$$f_x(x,y) = 2x + 3y \implies f_x(1,2) = 2(1) + 3(2) = 8$$
$$f_y(x,y) = 3x \implies f_y(1,2) = 3(1) = 3$$
Logo, $\nabla f(1,2) = (8,3)$.`,
            r`**Normalize o vetor direção $\mathbf v=(3,4)$:** seu módulo é $\|\mathbf v\| = \sqrt{3^2+4^2} = \sqrt{9+16} = \sqrt{25} = 5$. Dividindo cada componente por $5$, obtemos o vetor unitário:
$$\mathbf u = \frac{1}{5}(3,4) = \left(\frac{3}{5},\,\frac{4}{5}\right).$$`,
            r`**Calcule o produto escalar $\nabla f(1,2)\cdot\mathbf u$:**
$$D_{\mathbf u}f(1,2) = (8,3)\cdot\left(\frac{3}{5},\,\frac{4}{5}\right) = \frac{8\cdot 3 + 3\cdot 4}{5} = \frac{24 + 12}{5} = \frac{36}{5}.$$`,
          ],
          answer: r`$\dfrac{36}{5}$`,
          pitfalls: [
            r`Fazer $(8,3)\cdot(3,4)=36$ e esquecer de dividir por $\|\mathbf v\|=5$.`,
            r`Substituir o ponto $(1,2)$ antes de derivar — derive primeiro em $x$ e $y$, e só depois aplique $(1,2)$.`,
          ],
          takeaway: r`Vetor direção veio sem ser unitário? Divida pelo módulo dele antes de encostar no gradiente.`,
        },
        {
          type: "checkpoint",
          question: r`Para calcular a derivada direcional de $f$ na direção do vetor $\mathbf v = (6, 8)$, qual vetor $\mathbf u$ você deve colocar na fórmula $D_{\mathbf u}f = \nabla f \cdot \mathbf u$?`,
          options: [
            {
              label: r`$\mathbf u = (6, 8)$`,
              feedback: r`Cuidado! O comprimento de $(6,8)$ é $\sqrt{6^2+8^2}=\sqrt{100}=10$, não $1$. Usar $(6,8)$ direto deixaria sua resposta $10$ vezes maior do que deveria.`,
            },
            {
              label: r`$\mathbf u = \left(\dfrac{3}{5},\,\dfrac{4}{5}\right)$`,
              correct: true,
              feedback: r`Perfeito! Como $\|\mathbf v\|=\sqrt{36+64}=10$, dividimos por $10$: $\mathbf u = \left(\frac{6}{10},\frac{8}{10}\right) = \left(\frac{3}{5},\frac{4}{5}\right)$, que tem comprimento $1$.`,
            },
            {
              label: r`$\mathbf u = \left(\dfrac{6}{14},\,\dfrac{8}{14}\right)$`,
              feedback: r`Você dividiu pela soma $6+8=14$ em vez do comprimento euclidiano $\sqrt{6^2+8^2}=10$. O módulo do vetor sempre usa Pitágoras.`,
            },
          ],
        },
      ],
    },
    {
      id: "plano-tangente",
      title: "Plano tangente e aproximação linear",
      blocks: [
        {
          type: "text",
          text: r`No Cálculo 1, quando você dá um zoom forte em uma curva suave $y=f(x)$ perto de $x=a$, ela parece uma linha reta: a **reta tangente** $y=f(a)+f'(a)(x-a)$. Em duas variáveis, ao dar zoom em uma superfície suave $z=f(x,y)$ perto de $(a,b)$, ela se confunde com uma **rampa plana**: o **plano tangente**.`,
        },
        {
          type: "formula",
          title: "Plano tangente e aproximação linear a z = f(x, y) em (a, b)",
          text: r`$$z = L(x,y) = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b)$$ Quando $(x,y)$ está bem perto de $(a,b)$, o plano acompanha a superfície, então $f(x,y) \approx L(x,y)$.`,
        },
        {
          type: "intuition",
          title: "Lendo a equação sem decorar",
          text: r`Essa fórmula é só uma contabilidade de variação: você parte da altura inicial $f(a,b)$. Ao se deslocar $\Delta x = x-a$ na direção $x$, a altura muda aproximadamente $(\text{inclinação em }x)\cdot\Delta x = f_x(a,b)(x-a)$. Ao se deslocar $\Delta y = y-b$ na direção $y$, muda mais $f_y(a,b)(y-b)$. Somando tudo, você tem a nova altura estimada!`,
        },
        {
          type: "recipe",
          title: "Como achar o plano tangente ou estimar um valor",
          steps: [
            r`**Escolha o ponto base $(a,b)$:** ou o enunciado já dá o ponto, ou (em problemas de estimativa) você escolhe o ponto com números "redondos" mais próximo do alvo. Calcule $f(a,b)$.`,
            r`**Calcule as inclinações no ponto:** ache $f_x(a,b)$ e $f_y(a,b)$.`,
            r`**Monte o plano:** substitua tudo em $z = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b)$. Se o pedido for uma aproximação numérica, basta trocar $(x,y)$ pelo ponto desejado.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Plano tangente e aproximação linear",
          open: true,
          statement: r`Ache a equação do plano tangente à superfície $z = x^2 + y^2$ no ponto $(1,2,5)$ e use-o para estimar $(1{,}02)^2 + (1{,}97)^2$.`,
          understand: r`O ponto base já foi dado: $(a,b)=(1,2)$, onde $f(1,2)=1^2+2^2=5$. Vamos achar $f_x(1,2)$ e $f_y(1,2)$ para montar a equação do plano $L(x,y)$ e depois avaliar $L(1{,}02;\,1{,}97)$.`,
          steps: [
            r`**Calcule as derivadas parciais no ponto $(1,2)$:**
$$f_x(x,y) = 2x \implies f_x(1,2) = 2(1) = 2$$
$$f_y(x,y) = 2y \implies f_y(1,2) = 2(2) = 4$$`,
            r`**Monte a equação do plano tangente:**
$$z = 5 + 2(x-1) + 4(y-2)$$
Se quiser na forma simplificada, abra os parênteses:
$$z = 5 + 2x - 2 + 4y - 8 \implies z = 2x + 4y - 5.$$`,
            r`**Use a forma centrada em $(1,2)$ para estimar $(1{,}02)^2+(1{,}97)^2$:** aqui $x-1 = 0{,}02$ e $y-2 = -0{,}03$:
$$L(1{,}02;\,1{,}97) = 5 + 2(0{,}02) + 4(-0{,}03) = 5 + 0{,}04 - 0{,}12 = 4{,}92.$$
(O valor exato é $4{,}9213$ — a aproximação errou por apenas $0{,}0013$!)`,
          ],
          answer: r`Plano: $z = 5 + 2(x-1) + 4(y-2)$ (ou $z = 2x+4y-5$); estimativa: $4{,}92$`,
          pitfalls: [
            r`Deixar $2x$ e $4y$ no lugar de $f_x(1,2)$ e $f_y(1,2)$: a equação de um plano só tem $x$ e $y$ no primeiro grau!`,
            r`Abrir os parênteses antes de fazer uma aproximação numérica: usar $5 + 2\Delta x + 4\Delta y$ dá contas mentais muito mais rápidas e menos sujeitas a erro.`,
          ],
          takeaway: r`Para plano tangente, avalie as derivadas no ponto; para estimar valores vizinhos, deixe na forma $f(a,b)+f_x(a,b)\Delta x+f_y(a,b)\Delta y$.`,
        },
      ],
    },
    {
      id: "maximos-e-minimos",
      title: "Máximos e mínimos",
      blocks: [
        {
          type: "text",
          text: r`Imagine estar bem no topo de um morro (máximo local) ou bem no fundo de uma bacia (mínimo local) de uma superfície suave. Ali, o plano tangente fica completamente horizontal — a inclinação é zero tanto em $x$ quanto em $y$. Ou seja, todo candidato interior a máximo ou mínimo satisfaz $\nabla f(a,b) = (0,0)$.`,
        },
        {
          type: "intuition",
          title: "Por que gradiente zero não garante máximo nem mínimo?",
          text: r`Pense em uma **sela de cavalo** (ou no centro de uma batata Pringles). Bem no meio dela, o chão está plano ($\nabla f = \mathbf 0$), mas você **não** está nem num pico nem num fundo de vale: se andar para frente ou para trás, você sobe; se andar para os lados, você desce. Por isso chamamos quem zera $\nabla f$ de **ponto crítico** (apenas um candidato), e usamos as derivadas segundas para descobrir o formato da superfície ali.`,
        },
        {
          type: "formula",
          title: "Teste da segunda derivada (Hessiano)",
          text: r`Em um ponto crítico $(a,b)$ onde $f_x(a,b)=0$ e $f_y(a,b)=0$, calculamos:
$$D = f_{xx}(a,b)\,f_{yy}(a,b) - \big[f_{xy}(a,b)\big]^2$$
Esse número $D$ compara a concavidade nas duas direções com a "torção" mista $f_{xy}$.`,
        },
        {
          type: "compare",
          title: "Como ler o resultado do teste",
          left: {
            label: "D > 0 (mesma concavidade em tudo)",
            tone: "good",
            items: [
              r`**$D>0$ e $f_{xx}>0$:** tigela virada para cima $\implies$ **mínimo local**.`,
              r`**$D>0$ e $f_{xx}<0$:** tigela virada para baixo $\implies$ **máximo local**.`,
              r`Dica: quando $D>0$, $f_{xx}$ e $f_{yy}$ sempre têm o mesmo sinal!`,
            ],
          },
          right: {
            label: "D < 0 ou D = 0",
            tone: "bad",
            items: [
              r`**$D < 0$:** concavidades opostas (sobe num eixo, desce no outro) $\implies$ **ponto de sela** (não é extremo).`,
              r`**$D = 0$:** o teste é **inconclusivo**; é preciso analisar $f(x,y)$ diretamente perto do ponto.`,
            ],
          },
        },
        {
          type: "recipe",
          title: "Roteiro completo para achar e classificar pontos críticos",
          steps: [
            r`**Zere o gradiente:** resolva o sistema $\begin{cases} f_x(x,y)=0 \\ f_y(x,y)=0 \end{cases}$ para listar todos os pontos críticos.`,
            r`**Calcule as derivadas de 2ª ordem:** encontre as funções $f_{xx}$, $f_{yy}$ e $f_{xy}$.`,
            r`**Teste ponto por ponto:** substitua cada ponto crítico em $D = f_{xx}f_{yy}-f_{xy}^2$ e use o sinal de $D$ (e de $f_{xx}$, se $D>0$) para classificar.`,
          ],
        },
        {
          type: "warning",
          text: r`**Não corte variáveis ao resolver o sistema!** Se aparecer algo como $x^2 - x = 0$, **fature** como $x(x-1)=0$ para achar $x=0$ e $x=1$. Dividir os dois lados por $x$ joga fora a solução $x=0$ e custa metade da questão.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Encontrando e classificando pontos críticos",
          open: true,
          statement: r`Encontre e classifique todos os pontos críticos de $f(x,y)=x^3-3x+y^2$.`,
          understand: r`Primeiro resolvemos $f_x=0$ e $f_y=0$ simultaneamente para encontrar os pontos críticos. Depois calculamos $f_{xx}$, $f_{yy}$ e $f_{xy}$ para avaliar $D$ em cada ponto encontrado.`,
          steps: [
            r`**Monte e resolva o sistema $\nabla f = (0,0)$:**
$$f_x(x,y) = 3x^2 - 3 = 0 \implies 3(x^2-1)=0 \implies x = 1 \text{ ou } x = -1$$
$$f_y(x,y) = 2y = 0 \implies y = 0$$
Combinando os valores de $x$ com $y=0$, temos dois pontos críticos: **$(1,0)$** e **$(-1,0)$**.`,
            r`**Calcule as derivadas segundas:**
$$f_{xx} = 6x, \qquad f_{yy} = 2, \qquad f_{xy} = 0.$$
Logo, $D(x,y) = (6x)(2) - 0^2 = 12x$.`,
            r`**Classifique cada ponto crítico:** em **$(1,0)$**, temos $D = 12(1) = 12 > 0$ e $f_{xx}(1,0) = 6(1) = 6 > 0$, logo é **mínimo local**. Já em **$(-1,0)$**, temos $D = 12(-1) = -12 < 0$, logo é **ponto de sela**.`,
          ],
          answer: r`Mínimo local em $(1,0)$ e ponto de sela em $(-1,0)$`,
          pitfalls: [
            r`Esquecer a solução negativa $x=-1$ ao resolver $x^2=1$.`,
            r`Olhar só para $f_{xx}$ sem calcular $D$: mesmo que $f_{xx}>0$, se $f_{xy}$ for grande o bastante, $D$ pode dar negativo (sela)!`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Em um ponto crítico $(a,b)$, você calculou $f_{xx}=4$, $f_{yy}=1$ e $f_{xy}=3$. Como esse ponto deve ser classificado?`,
          options: [
            {
              label: r`Mínimo local, porque $f_{xx}>0$ e $f_{yy}>0$`,
              feedback: r`Quase todo mundo cai nessa! Ter $f_{xx}>0$ e $f_{yy}>0$ garante concavidade para cima só nos eixos $x$ e $y$, mas a derivada mista $f_{xy}=3$ "torce" a superfície nas diagonais: $D = 4\cdot 1 - 3^2 = -5 < 0$.`,
            },
            {
              label: r`Ponto de sela, porque $D = 4\cdot 1 - 3^2 = -5 < 0$`,
              correct: true,
              feedback: r`Exato! Como $D = f_{xx}f_{yy}-f_{xy}^2 = -5 < 0$, existe alguma direção diagonal em que a função cai, caracterizando um ponto de sela.`,
            },
            {
              label: r`Máximo local`,
              feedback: r`Para máximo local precisaríamos de $D>0$ e $f_{xx}<0$. Aqui, $D = 4\cdot 1 - 3^2 = -5 < 0$, o que indica ponto de sela.`,
            },
          ],
        },
      ],
    },
    {
      id: "lagrange",
      title: "Multiplicadores de Lagrange",
      blocks: [
        {
          type: "text",
          text: r`Até aqui procuramos extremos com $(x,y)$ solto pelo plano todo. Mas na prática quase sempre existe uma **restrição**: maximizar a área de um cercado usando $100\text{ m}$ de tela, ou achar o ponto de uma reta mais próximo da origem. Ou seja, queremos otimizar $f(x,y)$ **obrigando $(x,y)$ a ficar sobre a curva $g(x,y)=k$**.`,
        },
        {
          type: "intuition",
          title: "Por que os gradientes ficam paralelos no ponto ótimo?",
          text: r`Imagine caminhar ao longo da trilha $g(x,y)=k$ olhando para as curvas de nível de $f(x,y)=c$. Enquanto a trilha **atravessa** as curvas de nível, você ainda está mudando de altitude — logo, pode continuar andando para subir mais (ou descer mais). O extremo só acontece quando a trilha **tangencia** uma curva de nível de $f$. Como duas curvas tangentes têm a mesma direção perpendicular e o gradiente é sempre perpendicular à curva de nível, $\nabla f$ e $\nabla g$ precisam apontar na mesma reta — isto é, um é múltiplo escalar do outro!`,
        },
        {
          type: "plot",
          plot: {
            alt: "Reta de restrição x + y = 10 tangenciando a curva de nível xy = 25 no ponto (5, 5), e cortando a curva xy = 16 em dois pontos.",
            caption: r`Enquanto a restrição $x+y=10$ corta a curva $xy=16$, ainda dá para aumentar o produto. O máximo ocorre quando a reta apenas tangencia a curva de nível $xy=25$, em $(5,5)$.`,
            x: [-0.5, 10.5],
            y: [-0.5, 10.5],
            curves: [
              { f: (x) => 10 - x, label: "Restrição: x + y = 10", color: 1 },
              {
                f: (x) => (x > 0 ? 25 / x : Number.NaN),
                label: "Nível ótimo: xy = 25 (tangente)",
                color: 2,
              },
              {
                f: (x) => (x > 0 ? 16 / x : Number.NaN),
                label: "Nível menor: xy = 16 (corta em 2 pontos)",
                color: 3,
                dashed: true,
              },
            ],
            points: [{ x: 5, y: 5, label: "(5, 5)" }],
          },
        },
        {
          type: "formula",
          title: "Sistema dos Multiplicadores de Lagrange",
          text: r`Para achar os candidatos a máximo e mínimo de $f(x,y)$ sujeito a $g(x,y)=k$ (com $\nabla g \ne \mathbf 0$ na restrição), resolvemos:
$$\begin{cases} \nabla f(x,y) = \lambda\,\nabla g(x,y) \\ g(x,y) = k \end{cases}$$
A constante auxiliar $\lambda$ se chama **multiplicador de Lagrange**. Em duas variáveis, isso vira um sistema de $3$ equações ($f_x=\lambda g_x$, $f_y=\lambda g_y$ e $g=k$); em três variáveis, são $4$ equações ($f_x=\lambda g_x$, $f_y=\lambda g_y$, $f_z=\lambda g_z$ e $g=k$).`,
        },
        {
          type: "recipe",
          title: "Como resolver um problema de Lagrange sem travar",
          steps: [
            r`**Separe objetivo e restrição:** escreva claramente quem é $f$ (o que você quer maximizar/minimizar) e quem é $g(x,y)=k$ (a condição obrigatória).`,
            r`**Monte o sistema:** iguale cada parcial de $f$ a $\lambda$ vezes a parcial correspondente de $g$, e copie a equação da restrição.`,
            r`**Elimine $\lambda$:** você quase nunca precisa do valor numérico de $\lambda$. Use as equações do gradiente para isolar ou cancelar $\lambda$ e achar uma relação entre $x$ e $y$.`,
            r`**Substitua na restrição e compare:** jogue a relação encontrada em $g(x,y)=k$ para obter os pontos candidatos. Calcule $f$ em **todos** eles: o maior valor é o máximo, o menor é o mínimo.`,
          ],
        },
        {
          type: "warning",
          text: r`**Atenção ao dividir por $x$ ou $y$ para eliminar $\lambda$!** Se você tiver $2x = \lambda y$, dividir por $y$ só vale se $y\ne 0$. Antes de dividir por uma variável, sempre verifique à parte se $y=0$ (ou $x=0$) gera alguma solução válida na restrição.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Maximizando um produto com soma fixa",
          open: true,
          statement: r`Maximize $f(x,y)=xy$ sujeito à restrição $x+y=10$.`,
          understand: r`A função objetivo é $f(x,y)=xy$ e a restrição é $g(x,y)=x+y=10$. Vamos montar $\nabla f = \lambda\nabla g$, eliminar $\lambda$ para relacionar $x$ e $y$, e substituir na restrição (exatamente o caso ilustrado no gráfico acima).`,
          steps: [
            r`**Calcule os gradientes:**
$$\nabla f = (f_x, f_y) = (y, x), \qquad \nabla g = (g_x, g_y) = (1, 1).$$`,
            r`**Monte o sistema de Lagrange:**
$$\begin{cases} y = \lambda \cdot 1 \\ x = \lambda \cdot 1 \\ x + y = 10 \end{cases}$$`,
            r`**Elimine $\lambda$ e substitua na restrição:** das duas primeiras equações, tanto $y$ quanto $x$ valem $\lambda$, portanto $x = y$. Colocando $y=x$ em $x+y=10$:
$$x + x = 10 \implies 2x = 10 \implies x = 5 \implies y = 5.$$`,
            r`**Avalie $f$ no ponto encontrado:** $f(5,5) = 5\cdot 5 = 25$. (Como podemos escolher por exemplo $x=10, y=0$ dando $f=0 < 25$, ou $x=20, y=-10$ dando $f=-200$, $25$ é realmente o máximo global sobre a reta.)`,
          ],
          answer: r`Máximo $25$, atingido no ponto $(5,5)$`,
          takeaway: r`Na maioria das questões de Lagrange, igualar $\lambda$ entre as duas primeiras equações revela na hora a simetria entre as variáveis.`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Máximo e mínimo em um círculo",
          open: false,
          statement: r`Encontre o valor máximo e o valor mínimo de $f(x,y)=3x+4y$ sobre o círculo $x^2+y^2=25$.`,
          understand: r`Aqui $f(x,y)=3x+4y$ e a restrição é o círculo fechado $g(x,y)=x^2+y^2=25$. Como o círculo é fechado e limitado, com certeza teremos tanto um máximo quanto um mínimo entre os candidatos.`,
          steps: [
            r`**Monte $\nabla f = \lambda\nabla g$ e a restrição:**
$$\nabla f = (3,4), \qquad \nabla g = (2x, 2y)$$
$$\begin{cases} 3 = 2\lambda x \\ 4 = 2\lambda y \\ x^2+y^2 = 25 \end{cases}$$`,
            r`**Elimine $\lambda$ (checando zeros):** note que $2\lambda x = 3 \ne 0$, logo nem $\lambda$ nem $x$ podem ser zero (e o mesmo vale para $y$, pois $2\lambda y = 4$). Isolando $2\lambda$ nas duas equações:
$$\frac{3}{x} = 2\lambda = \frac{4}{y} \implies y = \frac{4}{3}x.$$`,
            r`**Substitua na restrição:**
$$x^2 + \left(\frac{4}{3}x\right)^2 = 25 \implies x^2 + \frac{16}{9}x^2 = 25 \implies \frac{25}{9}x^2 = 25 \implies x^2 = 9 \implies x = \pm 3.$$
Se $x=3$, então $y=\frac{4}{3}(3)=4$. Se $x=-3$, então $y=\frac{4}{3}(-3)=-4$.`,
            r`**Compare $f$ nos dois candidatos:** em $(3,4)$ temos $f(3,4) = 3(3) + 4(4) = 9 + 16 = 25$ (máximo), e em $(-3,-4)$ temos $f(-3,-4) = 3(-3) + 4(-4) = -9 - 16 = -25$ (mínimo).`,
          ],
          answer: r`Máximo $25$ em $(3,4)$ e mínimo $-25$ em $(-3,-4)$`,
          pitfalls: [
            r`Pegar só a raiz positiva $x=3$ ao resolver $x^2=9$ e perder o ponto mínimo $(-3,-4)$.`,
          ],
          takeaway: r`Em restrições fechadas como círculos e elipses, sempre aparecem pelo menos dois candidatos ($\pm$) — avalie $f$ em todos eles para separar máximo de mínimo.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\nabla f$ para $f=x^2y+y^3$ no ponto $(1,1)$.`,
        hint: r`$(f_x,f_y)$.`,
        steps: [r`$f_x=2xy$ e $f_y=x^2+3y^2$.`],
        answer: r`$\nabla f(1,1)=(2,4)$`,
      },
      {
        statement: r`Ache a derivada de $f=x^2+y^2$ em $(1,1)$ na direção de $(3,4)$.`,
        hint: r`Normalize a direção.`,
        steps: [r`$\nabla f=(2,2)$, $\mathbf u=\frac15(3,4)$: $\frac{6+8}5$.`],
        answer: r`$\dfrac{14}{5}$`,
      },
      {
        statement: r`Ache o plano tangente a $z=xy$ em $(2,3,6)$.`,
        hint: r`$f_x=y$ e $f_y=x$.`,
        steps: [r`$z=6+3(x-2)+2(y-3)$.`],
        answer: r`$z=3x+2y-6$`,
      },
      {
        statement: r`Ache e classifique o ponto crítico de $f=x^2+y^2-4x+6y$.`,
        hint: r`Complete quadrados ou zere o gradiente.`,
        steps: [
          r`$f_x=2x-4=0$ e $f_y=2y+6=0$: $(2,-3)$.`,
          r`$D=4>0$ e $f_{xx}=2>0$. $f(2,-3)=4+9-8-18$.`,
        ],
        answer: r`Mínimo em $(2,-3)$, com valor $-13$`,
      },
    ],
    [
      {
        statement: r`Em que direção $f=xe^y$ cresce mais rápido a partir de $(2,0)$, e com que taxa?`,
        hint: r`É a direção do gradiente.`,
        steps: [r`$\nabla f=(e^y,xe^y)=(1,2)$. Taxa: $|\nabla f|=\sqrt5$.`],
        answer: r`Na direção de $(1,2)$, com taxa $\sqrt5$`,
      },
      {
        statement: r`Classifique o ponto crítico de $f=x^2-y^2$.`,
        hint: r`Calcule $D$.`,
        steps: [r`Único crítico: $(0,0)$. $D=(2)(-2)-0=-4<0$.`],
        answer: r`Ponto de sela em $(0,0)$`,
      },
      {
        statement: r`Use a aproximação linear de $f=\sqrt{x^2+y^2}$ em $(3,4)$ para estimar $f(3{,}1;\,3{,}9)$.`,
        hint: r`$f_x=\frac xf$ e $f_y=\frac yf$.`,
        steps: [
          r`$f(3,4)=5$, $f_x=\frac35$ e $f_y=\frac45$.`,
          r`$5+0{,}6\cdot0{,}1+0{,}8\cdot(-0{,}1)$.`,
        ],
        answer: r`$\approx4{,}98$ (o valor exato é $4{,}982\ldots$)`,
      },
    ],
    [
      {
        statement: r`Classifique os pontos críticos de $f=x^3+y^3-3xy$.`,
        hint: r`De $f_x=0$, $y=x^2$; substitua em $f_y=0$.`,
        steps: [
          r`$3x^2-3y=0$ e $3y^2-3x=0$: $y=x^2$ e $x^4=x$, então $(0,0)$ e $(1,1)$.`,
          r`$D=36xy-9$. Em $(0,0)$: $-9$. Em $(1,1)$: $27>0$ com $f_{xx}=6>0$, e $f(1,1)=-1$.`,
        ],
        answer: r`Sela em $(0,0)$ e mínimo local $-1$ em $(1,1)$`,
      },
      {
        statement: r`Ache o máximo e o mínimo de $f=x+y$ no círculo $x^2+y^2=2$.`,
        hint: r`Lagrange: $(1,1)=\lambda(2x,2y)$.`,
        steps: [
          r`$x=y$, e $2x^2=2$ dá $x=\pm1$.`,
          r`$f(1,1)=2$ e $f(-1,-1)=-2$.`,
        ],
        answer: r`Máximo $2$ e mínimo $-2$`,
      },
      {
        statement: r`Uma caixa sem tampa deve ter volume $4$. Quais medidas gastam menos material?`,
        hint: r`Área $S=xy+2xz+2yz$ com $z=\frac4{xy}$.`,
        steps: [
          r`$S=xy+\dfrac8y+\dfrac8x$. $S_x=y-\frac8{x^2}=0$ e $S_y=x-\frac8{y^2}=0$.`,
          r`Por simetria $x=y$, e $x^3=8$: $x=y=2$ e $z=1$. $S=4+4+4$.`,
        ],
        answer: r`Base $2\times2$ e altura $1$, com área $12$`,
      },
    ],
    [
      {
        statement: r`Ache o ponto do plano $x+2y+2z=9$ mais próximo da origem.`,
        hint: r`Minimize $x^2+y^2+z^2$; o ponto fica na direção da normal $(1,2,2)$.`,
        steps: [
          r`Lagrange: $(2x,2y,2z)=\lambda(1,2,2)$, então $(x,y,z)=t(1,2,2)$.`,
          r`No plano: $t+4t+4t=9$, logo $t=1$. Distância: $\sqrt{1+4+4}$.`,
        ],
        answer: r`$(1,2,2)$, a uma distância $3$ da origem`,
      },
      {
        statement: r`Maximize $f=xyz$ com $x+y+z=12$ e $x,y,z>0$.`,
        hint: r`$\nabla f=\lambda(1,1,1)$ dá $yz=xz=xy$.`,
        steps: [r`$yz=xz$ dá $x=y$; $xz=xy$ dá $y=z$. Então $x=y=z=4$.`],
        answer: r`Máximo $64$`,
      },
      {
        statement: r`Classifique os pontos críticos de $f=x^4+y^4-4xy+1$.`,
        hint: r`$y=x^3$ e $x=y^3$.`,
        steps: [
          r`$x=x^9$: $x=0$ ou $x=\pm1$. Pontos: $(0,0)$, $(1,1)$ e $(-1,-1)$.`,
          r`$D=144x^2y^2-16$. Em $(0,0)$: $-16$. Em $(\pm1,\pm1)$: $128>0$ com $f_{xx}=12>0$; ali $f=-1$.`,
        ],
        answer: r`Sela em $(0,0)$; mínimos $-1$ em $(1,1)$ e $(-1,-1)$`,
      },
    ],
  ],
  moreTopics: [],
};
