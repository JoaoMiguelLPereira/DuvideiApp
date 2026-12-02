"""Signals & Systems — an animated introduction made with Manim.

Render all scenes with:

    manim -qm signals_and_systems.py

(or `-qh` for 1080p). Individual scenes can be rendered by name, e.g.:

    manim -qm signals_and_systems.py Intro
"""

from manim import *

# --- Palette ---
C_TITLE = "#EAEAEA"
C_SUB = "#9AA0A6"
C_SIGNAL = "#4ECDC4"     # teal
C_SIGNAL2 = "#FFD166"    # gold
C_SYSTEM = "#7B61FF"     # violet
C_ACCENT = "#FF6B6B"     # coral
C_AXIS = "#6B7280"
C_BG = "#0F1117"

config.background_color = C_BG


class Intro(Scene):
    """Title card with a sine-wave accent."""

    def construct(self):
        title = Text("Signals & Systems", weight=BOLD, font_size=78, color=C_TITLE)
        subtitle = Text(
            "A visual introduction to the language of signals",
            font_size=32, color=C_SUB,
        ).next_to(title, DOWN, buff=0.45)

        wave = FunctionGraph(lambda x: np.sin(x), x_range=[-3, 3], color=C_SIGNAL)
        wave.scale(0.5).move_to(UP * 2.6)

        self.play(FadeIn(title, shift=UP * 0.3), run_time=1.2)
        self.play(Create(wave), run_time=1.5)
        self.play(FadeIn(subtitle, shift=DOWN * 0.3), run_time=1.0)
        self.wait(1.2)
        self.play(FadeOut(title), FadeOut(subtitle), FadeOut(wave), run_time=0.8)


class ContinuousSignal(Scene):
    """Continuous-time sinusoid x(t) = A·sin(2πft)."""

    def construct(self):
        header = Text("Continuous-Time Signals", weight=BOLD, font_size=44, color=C_TITLE)
        header.to_edge(UP, buff=0.5)

        axes = Axes(
            x_range=[0, 2 * PI, PI / 2],
            y_range=[-1.6, 1.6, 0.8],
            x_length=7.5,
            y_length=3.6,
            axis_config={"color": C_AXIS, "stroke_width": 2},
            tips=False,
        ).move_to(DOWN * 0.2)

        x_label = axes.get_x_axis_label(MathTex("t", color=C_SUB), edge=RIGHT, direction=DOWN)
        y_label = axes.get_y_axis_label(MathTex("x(t)", color=C_SUB), edge=UP, direction=LEFT)

        graph = axes.plot(lambda t: np.sin(t), x_range=[0, 2 * PI], color=C_SIGNAL, stroke_width=5)
        eq = MathTex(r"x(t) = A \sin(2\pi f t)", color=C_SIGNAL, font_size=46).to_edge(DOWN, buff=0.5)

        self.play(FadeIn(header))
        self.play(Create(axes), Write(x_label), Write(y_label))
        self.play(Create(graph), run_time=2)
        self.play(Write(eq))
        self.wait(1.2)
        self.play(FadeOut(VGroup(header, axes, x_label, y_label, graph, eq)))


class DiscreteSignal(Scene):
    """Discrete-time sequence x[n] shown as a stem plot."""

    def construct(self):
        header = Text("Discrete-Time Signals", weight=BOLD, font_size=44, color=C_TITLE)
        header.to_edge(UP, buff=0.5)

        n_vals = list(range(0, 9))
        x_vals = [0.0, 1.0, 0.7, 0.4, 0.2, 0.05, -0.1, -0.3, -0.5]

        axes = Axes(
            x_range=[-0.5, 8.5, 1],
            y_range=[-1.2, 1.4, 0.4],
            x_length=8,
            y_length=3.6,
            axis_config={"color": C_AXIS, "stroke_width": 2},
            tips=False,
        ).move_to(DOWN * 0.2)

        x_label = axes.get_x_axis_label(MathTex("n", color=C_SUB), edge=RIGHT, direction=DOWN)
        y_label = axes.get_y_axis_label(MathTex("x[n]", color=C_SUB), edge=UP, direction=LEFT)

        stems = VGroup()
        dots = VGroup()
        for n, val in zip(n_vals, x_vals):
            top = axes.c2p(n, val)
            base = axes.c2p(n, 0)
            stems.add(Line(base, top, color=C_SIGNAL2, stroke_width=4))
            dots.add(Dot(top, color=C_SIGNAL2, radius=0.06))

        eq = MathTex(r"x[n] = \{ 0,\ 1,\ 0.7,\ 0.4,\ 0.2,\ \dots \}",
                     color=C_SIGNAL2, font_size=40).to_edge(DOWN, buff=0.5)

        self.play(FadeIn(header))
        self.play(Create(axes), Write(x_label), Write(y_label))
        self.play(Create(stems), Create(dots), run_time=1.5)
        self.play(Write(eq))
        self.wait(1.2)
        self.play(FadeOut(VGroup(header, axes, x_label, y_label, stems, dots, eq)))


class TheSystem(Scene):
    """A system maps an input signal into an output signal."""

    def construct(self):
        header = Text("What is a System?", weight=BOLD, font_size=44, color=C_TITLE)
        header.to_edge(UP, buff=0.5)

        box = RoundedRectangle(
            width=2.6, height=2.2, corner_radius=0.2,
            stroke_color=C_SYSTEM, stroke_width=5,
            fill_color=C_SYSTEM, fill_opacity=0.15,
        )
        box_label = Text("System", color=C_TITLE, font_size=34).move_to(box)

        in_axes = Axes(
            x_range=[0, PI, PI / 2], y_range=[-1.2, 1.2, 0.6],
            x_length=2.2, y_length=1.6,
            axis_config={"color": C_AXIS, "stroke_width": 2}, tips=False,
        ).move_to(LEFT * 4.1)
        in_wave = in_axes.plot(lambda t: np.sin(2 * t), x_range=[0, PI],
                               color=C_SIGNAL, stroke_width=4)
        in_label = Text("Input  x(t)", color=C_SIGNAL, font_size=26).next_to(in_axes, DOWN, buff=0.15)

        out_axes = Axes(
            x_range=[0, PI, PI / 2], y_range=[-1.2, 1.2, 0.6],
            x_length=2.2, y_length=1.6,
            axis_config={"color": C_AXIS, "stroke_width": 2}, tips=False,
        ).move_to(RIGHT * 4.1)
        out_wave = out_axes.plot(lambda t: 0.5 * np.sin(2 * t + PI), x_range=[0, PI],
                                 color=C_ACCENT, stroke_width=4)
        out_label = Text("Output  y(t)", color=C_ACCENT, font_size=26).next_to(out_axes, DOWN, buff=0.15)

        arrow_in = Arrow(start=in_axes.get_right(), end=box.get_left(), color=C_TITLE, buff=0.2)
        arrow_out = Arrow(start=box.get_right(), end=out_axes.get_left(), color=C_TITLE, buff=0.2)

        relation = MathTex(r"y(t) = \mathcal{T}\{x(t)\}",
                           color=C_TITLE, font_size=46).to_edge(DOWN, buff=0.5)

        self.play(FadeIn(header))
        self.play(Create(box), Write(box_label))
        self.play(Create(in_axes), Create(in_wave), Write(in_label))
        self.play(Create(out_axes), Create(out_wave), Write(out_label))
        self.play(Create(arrow_in), Create(arrow_out))
        self.play(Write(relation))
        self.play(Indicate(box, color=C_SYSTEM, scale_factor=1.05), run_time=1.2)
        self.wait(1.0)
        self.play(FadeOut(VGroup(header, box, box_label, in_axes, in_wave, in_label,
                                 out_axes, out_wave, out_label, arrow_in, arrow_out, relation)))


class CommonSignals(Scene):
    """The unit step and the unit impulse: two fundamental building blocks."""

    def construct(self):
        header = Text("Building Blocks", weight=BOLD, font_size=44, color=C_TITLE)
        header.to_edge(UP, buff=0.5)

        step_axes = Axes(
            x_range=[-3, 3, 1], y_range=[-0.4, 1.4, 0.5],
            x_length=4.5, y_length=2.6,
            axis_config={"color": C_AXIS, "stroke_width": 2}, tips=False,
        ).move_to(LEFT * 3 + DOWN * 0.4)
        step_graph = step_axes.plot(
            lambda t: np.where(t >= 0, 1.0, 0.0),
            x_range=[-3, 3], discontinuities=[0],
            color=C_SIGNAL, stroke_width=5, use_smoothing=False,
        )
        step_label = VGroup(
            Text("Unit step ", color=C_TITLE, font_size=28),
            MathTex(r"u(t)", color=C_SIGNAL, font_size=28),
        ).arrange(RIGHT, buff=0.1).next_to(step_axes, DOWN, buff=0.2)

        imp_axes = Axes(
            x_range=[-3, 3, 1], y_range=[-0.4, 1.4, 0.5],
            x_length=4.5, y_length=2.6,
            axis_config={"color": C_AXIS, "stroke_width": 2}, tips=False,
        ).move_to(RIGHT * 3 + DOWN * 0.4)
        impulse = Arrow(start=imp_axes.c2p(0, 0), end=imp_axes.c2p(0, 1),
                        color=C_ACCENT, buff=0, stroke_width=5)
        imp_label = VGroup(
            Text("Unit impulse ", color=C_TITLE, font_size=28),
            MathTex(r"\delta(t)", color=C_ACCENT, font_size=28),
        ).arrange(RIGHT, buff=0.1).next_to(imp_axes, DOWN, buff=0.2)

        self.play(FadeIn(header))
        self.play(Create(step_axes), Create(imp_axes))
        self.play(Create(step_graph), run_time=1.2)
        self.play(Write(step_label))
        self.play(Create(impulse))
        self.play(Write(imp_label))
        self.wait(1.5)
        self.play(FadeOut(VGroup(header, step_axes, step_graph, step_label,
                                 imp_axes, impulse, imp_label)))
