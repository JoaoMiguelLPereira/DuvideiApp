import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2024.2 de Física III da UFRJ, Versão A (só as questões 2, 4, 5b e 6
 * que temos). Os enunciados são os da prova; as resoluções são nossas.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

export const f3_p1_2024_2_a: Exam = {
  slug: "p1-2024-2-a",
  title: "P1",
  semester: "2024.2",
  details: "Física 3, Primeira Prova, Versão A (questões 2, 4, 5b e 6)",
  questions: [
    q(
      "Questão 2",
      r`Considere um condutor, em equilíbrio eletrostático, ocupando uma região tridimensional $\mathcal R$, com superfície $S$. Qual(is) das seguintes afirmativas é(são) verdadeira(s)? (I) A carga total do condutor é sempre zero; (II) O potencial elétrico em $S$ é sempre zero; (III) O campo elétrico em qualquer ponto do interior de $\mathcal R$ é sempre zero.`,
      [
        r`**(I) Falsa.** Um condutor pode estar carregado, por exemplo uma esfera metálica com carga $Q$. O equilíbrio só diz onde a carga fica (na superfície), não que ela é zero.`,
        r`**(II) Falsa.** A superfície é uma **equipotencial**: o potencial tem o mesmo valor em todos os pontos dela. Mas esse valor não precisa ser zero; uma esfera com carga $Q$ fica a $V=\dfrac{Q}{4\pi\varepsilon_0R}$.`,
        r`**(III) Verdadeira.** No material do condutor há cargas livres. Se houvesse campo lá dentro, elas se moveriam e não haveria equilíbrio. Então $\vec E=\vec0$ em todo o interior de $\mathcal R$.`,
      ],
      r`(C) Apenas III.`,
      { options: [r`Apenas $I$`, r`Apenas $II$`, r`Apenas $III$`, r`Apenas $I$ e $II$`, r`Apenas $I$ e $III$`, r`Apenas $II$ e $III$`, "Todas", "Nenhuma"] },
    ),
    q(
      "Questão 4",
      r`Considere duas cascas esféricas, finas, concêntricas. Inicialmente, a casca externa possui carga $-20\,C$ e a interna possui $10\,C$, com ambas em equilíbrio eletrostático. Num certo instante, a casca externa é aterrada. Assinale o que ocorre com o sistema.`,
      [
        r`**O que o aterramento impõe.** Ligada à Terra, a casca externa fica com o potencial da Terra, que é o mesmo do infinito: $V_{\text{ext}}=0$.`,
        r`**Consequência.** Fora das cascas, o campo é o de uma carga pontual com a carga total, $Q_{\text{tot}}/(4\pi\varepsilon_0r^2)$, e o potencial na casca externa (raio $R$) é $\dfrac{Q_{\text{tot}}}{4\pi\varepsilon_0R}$. Para ele ser zero, a carga total tem que ser zero: $10+Q_{\text{ext}}=0$, então $Q_{\text{ext}}=-10\,C$.`,
        r`**Quem se move.** A casca externa vai de $-20\,C$ para $-10\,C$: perde carga negativa. Nos metais, quem se move são os elétrons (os prótons ficam presos nos núcleos). Logo, elétrons saem da casca externa para a Terra até ela ficar com $-10\,C$.`,
      ],
      r`(A) Elétrons são deslocados da casca externa para a Terra, até que a casca externa tenha carga $-10\,C$.`,
      {
        options: [
          r`Elétrons são deslocados da casca externa para a Terra, até que a casca externa tenha carga $-10\,C$.`,
          "Prótons são deslocados da Terra para a casca externa, até neutralizar a casca externa.",
          "Elétrons são deslocados da casca externa para a Terra, até neutralizar a casca externa.",
          "Prótons são deslocados da casca externa para a Terra.",
          "Elétrons são deslocados da Terra para a casca externa.",
        ],
      },
    ),
    q(
      "Questão 5b",
      r`Uma esfera condutora de raio $a$ com carga $Q$ está envolta por uma casca esférica isolante de raio interno $a$ e raio externo $2a$ com densidade volumar de carga constante $\rho=\dfrac{3Q}{4\pi a^3}$.

b) O vetor campo elétrico em todo o espaço.`,
      [
        r`**Simetria.** Tudo é esférico, então $\vec E=E_r(r)\hat r$ e, numa gaussiana esférica de raio $r$, $E_r\cdot4\pi r^2=\dfrac{Q_{\text{int}}}{\varepsilon_0}$.`,
        r`**$r<a$ (dentro do condutor).** Em equilíbrio, $\vec E=\vec0$. (A carga $Q$ fica toda na superfície da esfera.)`,
        r`**$a<r<2a$.** $Q_{\text{int}}=Q+\rho\cdot\dfrac43\pi\left(r^3-a^3\right)=Q+Q\,\dfrac{r^3-a^3}{a^3}=Q\dfrac{r^3}{a^3}$. Então $\vec E=\dfrac{Q\,r}{4\pi\varepsilon_0a^3}\hat r$: cresce linearmente com $r$.`,
        r`**$r>2a$.** Carga total: $Q\dfrac{(2a)^3}{a^3}=8Q$. Então $\vec E=\dfrac{8Q}{4\pi\varepsilon_0r^2}\hat r=\dfrac{2Q}{\pi\varepsilon_0r^2}\hat r$.`,
        r`**Conferindo em $r=2a$:** por dentro, $\dfrac{Q\cdot2a}{4\pi\varepsilon_0a^3}=\dfrac{Q}{2\pi\varepsilon_0a^2}$; por fora, $\dfrac{2Q}{\pi\varepsilon_0\cdot4a^2}=\dfrac{Q}{2\pi\varepsilon_0a^2}$. É contínuo, como deve ser (não há carga superficial em $2a$).`,
      ],
      r`$\vec E=\vec0$ para $r<a$; $\vec E=\dfrac{Qr}{4\pi\varepsilon_0a^3}\hat r$ para $a<r<2a$; $\vec E=\dfrac{2Q}{\pi\varepsilon_0r^2}\hat r$ para $r>2a$.`,
    ),
    q(
      "Questão 6",
      r`Considere um capacitor cilíndrico, com tubos interno e externo coaxiais, de raios $R$ e $3R$, respectivamente, com altura $11R$, de modo que efeitos de borda possam ser desprezados. O tubo interno possui carga $Q$ e o externo, $-Q$. Qual é a energia armazenada no campo elétrico, entre os raios $R$ e $2R$?`,
      [
        r`**Campo entre os tubos.** Gaussiana cilíndrica de raio $s$ ($R<s<3R$) e altura $L=11R$: $E\cdot2\pi sL=\dfrac{Q}{\varepsilon_0}$, logo $E(s)=\dfrac{Q}{2\pi\varepsilon_0Ls}$.`,
        r`**Densidade de energia.** $u=\dfrac{\varepsilon_0}{2}E^2=\dfrac{Q^2}{8\pi^2\varepsilon_0L^2s^2}$.`,
        r`**Integral só entre $R$ e $2R$.** Com cascas cilíndricas de volume $dV=2\pi sL\,ds$: $U=\displaystyle\int_R^{2R}\dfrac{Q^2}{8\pi^2\varepsilon_0L^2s^2}\,2\pi sL\,ds=\dfrac{Q^2}{4\pi\varepsilon_0L}\int_R^{2R}\dfrac{ds}{s}=\dfrac{Q^2}{4\pi\varepsilon_0L}\ln2$.`,
        r`**Com $L=11R$:** $U=\dfrac{Q^2\ln2}{44\pi\varepsilon_0R}$. (A energia total, de $R$ a $3R$, seria a mesma conta com $\ln3$.)`,
      ],
      r`$U=\dfrac{Q^2\ln2}{44\pi\varepsilon_0R}$`,
    ),
  ],
};
