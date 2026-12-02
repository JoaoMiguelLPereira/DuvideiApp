'''Transformada de Laplace - aula animada (~5 min) feita com Manim.

Renderir todas as cenas:
    manim -qm -a laplace_transform.py
'''

from manim import *
import numpy as np

# --- Paleta ---
C_TITLE = '#EAEAEA'
C_SUB = '#9AA0A6'
C_MAIN = '#4ECDC4'
C_ACCENT = '#FFD166'
C_SYS = '#7B61FF'
C_RED = '#FF6B6B'
C_AXIS = '#6B7280'
C_BG = '#0F1117'

config.background_color = C_BG


def header(text):
    return Text(text, weight=BOLD, font_size=40, color=C_TITLE).to_edge(UP, buff=0.45)


class S1_Titulo(Scene):
    def construct(self):
        title = Text('Transformada de Laplace', weight=BOLD, font_size=68, color=C_TITLE)
        subtitle = Text('De equações diferenciais à álgebra', font_size=34, color=C_SUB)
        subtitle.next_to(title, DOWN, buff=0.4)
        line = Line(LEFT * 4, RIGHT * 4, color=C_MAIN, stroke_width=3).next_to(subtitle, DOWN, buff=0.5)
        integral = MathTex(r'F(s)=\int_{0}^{\infty} f(t)\,e^{-st}\,dt', color=C_AXIS, font_size=40)
        integral.next_to(line, DOWN, buff=0.6)

        self.play(FadeIn(title, shift=UP * 0.3), run_time=1.5)
        self.play(Create(line), run_time=1.0)
        self.play(Write(subtitle), run_time=1.2)
        self.play(Write(integral), run_time=1.5)
        self.play(Indicate(integral, color=C_MAIN), run_time=1.5)
        self.wait(12.5)
        self.play(FadeOut(VGroup(title, subtitle, line, integral)), run_time=1.0)


class S2_Motivacao(Scene):
    def construct(self):
        h = header('Por que usar a Transformada?')
        time_h = Text('Domínio do tempo', font_size=30, color=C_RED).move_to(UP * 2.1)
        time_eq = MathTex(r"y''(t)+3y'(t)+2y(t)=f(t)", font_size=44, color=C_TITLE)
        time_eq.next_to(time_h, DOWN, buff=0.25)
        arrow = Arrow(start=UP * 1.0, end=UP * -0.1, color=C_MAIN, stroke_width=6)
        arrow_lbl = MathTex(r'\mathcal{L}', font_size=46, color=C_MAIN).next_to(arrow, RIGHT, buff=0.3)
        s_h = Text('Domínio de s', font_size=30, color=C_MAIN).move_to(DOWN * 1.0)
        s_eq = MathTex(r'\big(s^2+3s+2\big)\,Y(s)=F(s)', font_size=44, color=C_TITLE)
        s_eq.next_to(s_h, DOWN, buff=0.25)
        alg = Text('...vira álgebra!', font_size=30, color=C_ACCENT)
        alg.next_to(s_eq, DOWN, buff=0.3)

        self.play(FadeIn(h), run_time=1.0)
        self.play(Write(time_h), Write(time_eq), run_time=1.6)
        self.play(Create(arrow), run_time=0.8)
        self.play(Write(arrow_lbl), run_time=0.6)
        self.play(Write(s_h), Write(s_eq), run_time=1.6)
        self.play(Write(alg), run_time=0.8)
        self.play(Indicate(s_eq, color=C_MAIN), run_time=1.5)
        self.wait(26.1)
        self.play(FadeOut(VGroup(h, time_h, time_eq, arrow, arrow_lbl, s_h, s_eq, alg)), run_time=1.0)


class S3_Definicao(Scene):
    def construct(self):
        h = header('Definição')
        integral = MathTex(r'F(s)=\mathcal{L}\{f(t)\}=\int_{0}^{\infty} f(t)\,e^{-st}\,dt', font_size=50, color=C_TITLE).move_to(UP * 1.3)
        box = SurroundingRectangle(integral, color=C_ACCENT, buff=0.3)
        s_note = MathTex(r's=\sigma+j\omega\in\mathbb{C}', font_size=42, color=C_MAIN)
        s_note.next_to(box, DOWN, buff=0.7)
        cond = VGroup(
            Text('válida para', font_size=28, color=C_SUB),
            MathTex(r'\operatorname{Re}(s)>\sigma_0', font_size=32, color=C_SUB),
            Text('(região de convergência)', font_size=26, color=C_AXIS),
        ).arrange(RIGHT, buff=0.25)
        cond.next_to(s_note, DOWN, buff=0.5)

        self.play(FadeIn(h), run_time=1.0)
        self.play(Write(integral), run_time=3.0)
        self.play(Create(box), run_time=1.0)
        self.play(Write(s_note), run_time=1.5)
        self.play(FadeIn(cond, shift=DOWN * 0.2), run_time=1.2)
        self.play(Indicate(box, color=C_ACCENT), run_time=1.5)
        self.wait(34.8)
        self.play(FadeOut(VGroup(h, integral, box, s_note, cond)), run_time=1.0)


class S4_Exponencial(Scene):
    def construct(self):
        h = header('Exemplo: a exponencial')
        l1 = MathTex(r'\mathcal{L}\{e^{-at}\,u(t)\}=\int_{0}^{\infty} e^{-at}\,e^{-st}\,dt', font_size=42, color=C_TITLE).move_to(UP * 1.7)
        l2 = MathTex(r'=\int_{0}^{\infty} e^{-(s+a)t}\,dt', font_size=42, color=C_TITLE).next_to(l1, DOWN, buff=0.35)
        l3 = MathTex(r'=\left[\,\dfrac{-1}{s+a}\,e^{-(s+a)t}\,\right]_{0}^{\infty}', font_size=42, color=C_TITLE).next_to(l2, DOWN, buff=0.35)
        l4 = MathTex(r'=\dfrac{1}{s+a},\qquad \operatorname{Re}(s)>-a', font_size=46, color=C_ACCENT).next_to(l3, DOWN, buff=0.45)
        box = SurroundingRectangle(l4, color=C_ACCENT, buff=0.25)
        special = VGroup(
            Text('Caso particular (a = 0):', font_size=26, color=C_SUB),
            MathTex(r'\mathcal{L}\{u(t)\}=\dfrac{1}{s}', font_size=34, color=C_MAIN),
        ).arrange(RIGHT, buff=0.3).to_edge(DOWN, buff=0.5)

        self.play(FadeIn(h), run_time=1.0)
        self.play(Write(l1), run_time=2.0)
        self.play(Write(l2), run_time=2.0)
        self.play(Write(l3), run_time=2.0)
        self.play(Write(l4), Create(box), run_time=2.0)
        self.play(FadeIn(special, shift=UP * 0.2), run_time=1.5)
        self.play(Indicate(box, color=C_ACCENT), run_time=1.5)
        self.wait(37.0)
        self.play(FadeOut(VGroup(h, l1, l2, l3, l4, box, special)), run_time=1.0)


class S5_Propriedades(Scene):
    def construct(self):
        h = header('Propriedades essenciais')
        lin_h = Text('Linearidade', font_size=30, color=C_MAIN)
        lin = MathTex(r'\mathcal{L}\{a\,f+b\,g\}=a\,F(s)+b\,G(s)', font_size=40, color=C_TITLE)
        top = VGroup(lin_h, lin).arrange(DOWN, buff=0.2)
        der_h = Text('Derivada', font_size=30, color=C_ACCENT)
        der1 = MathTex(r"\mathcal{L}\{f'(t)\}=s\,F(s)-f(0^-)", font_size=40, color=C_TITLE)
        der2 = MathTex(r"\mathcal{L}\{f''(t)\}=s^2F(s)-s\,f(0^-)-f'(0^-)", font_size=40, color=C_TITLE)
        bot = VGroup(der_h, der1, der2).arrange(DOWN, buff=0.2)
        content = VGroup(top, bot).arrange(DOWN, buff=0.7).move_to(UP * 0.4)
        note = Text('Derivar no tempo = multiplicar por s', font_size=30, color=C_MAIN).to_edge(DOWN, buff=0.7)

        self.play(FadeIn(h), run_time=1.0)
        self.play(Write(top), run_time=1.5)
        self.play(Write(bot), run_time=2.0)
        self.play(Write(note), run_time=1.5)
        self.play(Indicate(note, color=C_MAIN), run_time=1.5)
        self.wait(41.5)
        self.play(FadeOut(VGroup(h, content, note)), run_time=1.0)


class S6_Aplicacao(Scene):
    def construct(self):
        h = header('Resolvendo uma EDO')
        prob = MathTex(r"y'(t)+2y(t)=0,\qquad y(0)=3", font_size=44, color=C_TITLE).move_to(UP * 2.0)
        step = Text('1) Aplicar a transformada:', font_size=26, color=C_MAIN).next_to(prob, DOWN, buff=0.4)
        s1 = MathTex(r's\,Y(s)-y(0)+2\,Y(s)=0', font_size=40, color=C_TITLE).next_to(step, DOWN, buff=0.2)
        step2 = Text('2) Isolar Y(s):', font_size=26, color=C_MAIN).next_to(s1, DOWN, buff=0.35)
        s2 = MathTex(r'(s+2)\,Y(s)=3\quad\Rightarrow\quad Y(s)=\dfrac{3}{s+2}', font_size=40, color=C_TITLE).next_to(step2, DOWN, buff=0.2)
        step3 = Text('3) Transformada inversa:', font_size=26, color=C_MAIN).next_to(s2, DOWN, buff=0.35)
        s3 = MathTex(r'y(t)=\mathcal{L}^{-1}\{Y(s)\}=3\,e^{-2t}', font_size=44, color=C_ACCENT).next_to(step3, DOWN, buff=0.2)
        box = SurroundingRectangle(s3, color=C_ACCENT, buff=0.25)

        self.play(FadeIn(h), run_time=1.0)
        self.play(Write(prob), run_time=1.5)
        self.play(FadeIn(step), run_time=0.8)
        self.play(Write(s1), run_time=1.6)
        self.play(FadeIn(step2), run_time=0.8)
        self.play(Write(s2), run_time=1.8)
        self.play(FadeIn(step3), run_time=0.8)
        self.play(Write(s3), Create(box), run_time=1.8)
        self.play(Indicate(box, color=C_ACCENT), run_time=1.5)
        self.wait(47.4)
        self.play(FadeOut(VGroup(h, prob, step, s1, step2, s2, step3, s3, box)), run_time=1.0)


class S7_Tabela(Scene):
    def construct(self):
        h = header('Pares notáveis')
        table = MathTex(
            r'\begin{array}{c|c} f(t) & F(s) \\[4pt] \hline \delta(t) & 1 \\ u(t) & \dfrac{1}{s} \\ t & \dfrac{1}{s^2} \\ e^{-at} & \dfrac{1}{s+a} \\ \sin(\omega t) & \dfrac{\omega}{s^2+\omega^2} \\ \cos(\omega t) & \dfrac{s}{s^2+\omega^2} \end{array}',
            font_size=34,
        ).scale_to_fit_height(5.2).move_to(DOWN * 0.2)

        self.play(FadeIn(h), run_time=1.0)
        self.play(Write(table), run_time=2.5)
        self.play(Indicate(table, color=C_MAIN), run_time=1.5)
        self.wait(19.0)
        self.play(FadeOut(VGroup(h, table)), run_time=1.0)


class S8_Fechamento(Scene):
    def construct(self):
        title = Text('Em resumo', weight=BOLD, font_size=44, color=C_TITLE).move_to(UP * 2.6)
        bullets = VGroup(
            Text('Transforma EDOs em equações algébricas', font_size=32, color=C_SUB),
            Text('A derivada vira multiplicação por s', font_size=32, color=C_SUB),
            Text('Resolva em s e volte com a inversa', font_size=32, color=C_SUB),
        ).arrange(DOWN, aligned_edge=LEFT, buff=0.4).move_to(UP * 0.6)
        arrow = MathTex(r'\mathcal{L}\;\longleftrightarrow\;\mathcal{L}^{-1}', font_size=52, color=C_MAIN)
        arrow.next_to(bullets, DOWN, buff=0.9)
        fim = Text('Fim', font_size=40, color=C_ACCENT).to_edge(DOWN, buff=0.7)

        self.play(FadeIn(title, shift=DOWN * 0.2), run_time=1.0)
        self.play(LaggedStart(*[FadeIn(b, shift=RIGHT * 0.3) for b in bullets], lag_ratio=0.3), run_time=2.0)
        self.play(Write(arrow), run_time=1.5)
        self.play(FadeIn(fim), run_time=0.8)
        self.play(Indicate(arrow, color=C_MAIN), run_time=1.2)
        self.wait(7.5)
        self.play(FadeOut(VGroup(title, bullets, arrow, fim)), run_time=1.0)
