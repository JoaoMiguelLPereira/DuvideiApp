# Roteiro de narração — “Transformada de Laplace” (≈ 5:00)

Vídeo base: `laplace_transform.mp4` (5:00.2, 720p, 30 fps, **sem áudio**).
Grave a voz por cima seguindo os tempos abaixo. Cada bloco de narração foi
escrito para caber na sua janela de tempo (leitura calma ≈ 2,5 palavras/s).

## Linha do tempo

| # | Seção | Início | Fim | Duração |
|---|-------|--------|-----|---------|
| 1 | Título | 0:00 | 0:20 | 20 s |
| 2 | Motivação | 0:20 | 0:55 | 35 s |
| 3 | Definição | 0:55 | 1:40 | 45 s |
| 4 | Exemplo (exponencial) | 1:40 | 2:30 | 50 s |
| 5 | Propriedades | 2:30 | 3:20 | 50 s |
| 6 | Aplicação (EDO) | 3:20 | 4:20 | 60 s |
| 7 | Pares notáveis | 4:20 | 4:45 | 25 s |
| 8 | Fechamento | 4:45 | 5:00 | 15 s |

---

## Seção 1 — Título (0:00 – 0:20)
**Na tela:** “Transformada de Laplace” + “De equações diferenciais à álgebra” e a integral da definição.
**Narração:**
> Olá! Nesta aula vamos conhecer a Transformada de Laplace. Ela é uma ferramenta poderosa da engenharia e da matemática aplicada: transforma equações diferenciais complicadas em problemas de álgebra muito mais simples. Vamos ver a definição, um exemplo e como ela resolve um sistema.

## Seção 2 — Motivação (0:20 – 0:55)
**Na tela:** Uma EDO (y'' + 3y' + 2y = f) no “domínio do tempo” e uma seta (L) levando à equação algébrica no “domínio de s”.
**Narração:**
> Considere uma equação diferencial como y duas linhas, mais três y linha, mais dois y igual a f de t. Resolver isso no domínio do tempo costuma ser trabalhoso. A ideia da Transformada de Laplace é levar o problema para outro domínio, o domínio de s. Ali, as derivadas viram multiplicações, e a equação diferencial se transforma numa simples equação algébrica. Resolvemos na álgebra e, depois, voltamos ao domínio do tempo.

## Seção 3 — Definição (0:55 – 1:40)
**Na tela:** A definição F(s) = ∫ f(t)·e^(−st) dt, com s = σ + jω e a região de convergência.
**Narração:**
> Formalmente, a Transformada de Laplace de uma função f de t é a integral, de zero a infinito, de f de t vezes e elevado a menos s t, d t. O resultado é uma nova função, F de s. Aqui, s é um número complexo: s igual a sigma mais j ômega. Repare que a transformada pega uma função do tempo e a leva para o domínio da frequência complexa. Essa integral nem sempre converge: ela existe para valores de s cuja parte real é maior que certo limite, chamado de região de convergência.

## Seção 4 — Exemplo: a exponencial (1:40 – 2:30)
**Na tela:** Cálculo passo a passo de L{e^(−at)·u(t)} = 1/(s+a), e o caso particular L{u(t)} = 1/s.
**Narração:**
> Vamos calcular a transformada de uma exponencial. Tomemos e elevado a menos a t, multiplicada pelo degrau unitário u de t. Substituindo na definição, ficamos com a integral de e elevado a menos a t, vezes e elevado a menos s t. Somando os expoentes, obtemos e elevado a menos s mais a, vezes t. Integrando, chegamos a menos um sobre s mais a, vezes e elevado a menos s mais a, t, avaliado de zero a infinito. No limite superior, o termo vai a zero; no inferior, sobra um. O resultado é um sobre s mais a. Um caso particular: se a for zero, a transformada do degrau é um sobre s.

## Seção 5 — Propriedades (2:30 – 3:20)
**Na tela:** Linearidade e, em destaque, a propriedade da derivada (1ª e 2ª).
**Narração:**
> Duas propriedades tornam a transformada tão útil. A primeira é a linearidade: a transformada de uma combinação a vezes f mais b vezes g é simplesmente a vezes F de s mais b vezes G de s. A segunda, e mais importante, é a propriedade da derivada: a transformada de f linha é s vezes F de s, menos f de zero. E para a segunda derivada, s ao quadrado vezes F de s, menos s vezes f de zero, menos f linha de zero. Em palavras: derivar no tempo equivale a multiplicar por s. É por isso que as equações diferenciais viram equações algébricas.

## Seção 6 — Aplicação: resolvendo uma EDO (3:20 – 4:20)
**Na tela:** Passo a passo de y' + 2y = 0, y(0)=3 → Y(s)=3/(s+2) → y(t)=3e^(−2t).
**Narração:**
> Agora, um exemplo completo. Resolva y linha mais dois y igual a zero, com y de zero igual a três. Primeiro, aplicamos a transformada a toda a equação. Pela propriedade da derivada, y linha vira s vezes Y de s, menos y de zero. Substituindo y de zero por três, obtemos s vezes Y, menos três, mais dois Y, igual a zero. Segundo passo: isolamos Y de s. Juntando os termos, s mais dois vezes Y igual a três, e então Y de s é igual a três sobre s mais dois. Terceiro passo: voltamos ao domínio do tempo com a transformada inversa. Reconhecendo o par notável, concluímos que y de t é igual a três, vezes e elevado a menos dois t. Pronto: resolvemos a equação diferencial usando apenas álgebra.

## Seção 7 — Pares notáveis (4:20 – 4:45)
**Na tela:** Tabela f(t) ↔ F(s): impulso, degrau, t, exponencial, seno e cosseno.
**Narração:**
> Na prática, não calculamos a integral toda vez. Usamos uma tabela de pares notáveis. Por exemplo: o impulso se transforma em um; o degrau, em um sobre s; t, em um sobre s ao quadrado; a exponencial, em um sobre s mais a; e o seno e o cosseno têm suas expressões, que você pode consultar rapidamente.

## Seção 8 — Fechamento (4:45 – 5:00)
**Na tela:** “Em resumo”, os três pontos-chave e o símbolo L ↔ L⁻¹.
**Narração:**
> Resumindo: a Transformada de Laplace converte equações diferenciais em álgebra, a derivada vira multiplicação por s, e ao final voltamos com a transformada inversa. Com essas ideias, você resolve muitos problemas de sinais e sistemas. Até a próxima!

---

## Dicas de gravação
- Grave **um trecho por seção**, começando exatamente quando a seção aparece na tela (use os tempos da tabela como referência).
- Fale com calma; se sobrar tempo, mantenha silêncio até a próxima seção — o vídeo “espera”.
- Se um bloco ficar longo, corte palavras de apoio (ex.: “repare que”, “por exemplo”) antes de acelerar a fala.
- Ao terminar, dá para juntar seus áudios ao vídeo com ffmpeg (alinhando cada trecho ao início da sua seção). Posso preparar esse merge quando você tiver os arquivos.
