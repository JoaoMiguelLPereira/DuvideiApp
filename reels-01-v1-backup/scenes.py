"""Manim geometric & conceptual scenes for FOKAR — REELS 01 (1080x1920, 30fps).

Renders:
  - Scene04Reflection: Passive consumption vs. Active knowledge graph -> "APRENDER"
  - Scene05Turn:       Chaotic study fragments magnetizing into a structured system
"""
from __future__ import annotations

import math
import random
from manim import (
    BLUE,
    DOWN,
    LEFT,
    ORIGIN,
    RIGHT,
    UP,
    Circle,
    Create,
    DashedLine,
    Dot,
    FadeIn,
    FadeOut,
    GrowFromCenter,
    LaggedStart,
    Line,
    Polygon,
    Rectangle,
    RoundedRectangle,
    Scene,
    ShowPassingFlash,
    Text,
    VGroup,
    VMobject,
    Write,
    config as mconfig,
    smooth,
    rate_functions,
)
import numpy as np

import config as proj_config

# Configure vertical 9:16 Reels canvas
mconfig.pixel_width = proj_config.WIDTH
mconfig.pixel_height = proj_config.HEIGHT
mconfig.frame_width = 9.0
mconfig.frame_height = 16.0
mconfig.frame_rate = proj_config.FPS
mconfig.background_color = proj_config.COLORS["bg_deep"]

# Palette shortcuts
BG_DEEP = proj_config.COLORS["bg_deep"]
BG_NAVY = proj_config.COLORS["bg_navy"]
SURFACE = proj_config.COLORS["surface"]
BORDER = proj_config.COLORS["border"]
PRIMARY = proj_config.COLORS["primary"]
ACCENT = proj_config.COLORS["accent"]
ACCENT_SOFT = proj_config.COLORS["accent_soft"]
WHITE = proj_config.COLORS["white"]
MUTED = proj_config.COLORS["muted"]
DIM = proj_config.COLORS["dim"]
CORAL = proj_config.COLORS["coral"]

FONT_SANS = "DejaVu Sans"


def get_scene_duration(scene_id: str, fallback: float) -> float:
    try:
        timings = proj_config.load_timings()
        for s in timings["scenes"]:
            if s["id"] == scene_id:
                return float(s["duration"])
    except Exception:
        pass
    return fallback


def make_blueprint_grid() -> VGroup:
    """Subtle architectural background grid for editorial depth."""
    grid = VGroup()
    for x in np.arange(-4.0, 4.5, 1.0):
        line = Line([x, -8.0, 0], [x, 8.0, 0], stroke_width=0.7, stroke_color="#13254A", stroke_opacity=0.35)
        grid.add(line)
    for y in np.arange(-7.0, 8.0, 1.0):
        line = Line([-4.5, y, 0], [4.5, y, 0], stroke_width=0.7, stroke_color="#13254A", stroke_opacity=0.35)
        grid.add(line)
    return grid


def make_eyebrow(label: str) -> VGroup:
    dot = Dot(radius=0.065, color=ACCENT)
    txt = Text(label, font=FONT_SANS, font_size=22, color=ACCENT_SOFT, weight="BOLD")
    grp = VGroup(dot, txt).arrange(RIGHT, buff=0.18)
    grp.move_to([0, 6.45, 0])
    return grp


class Scene04Reflection(Scene):
    """Scene 04 — A Reflexão: Consumo Passivo vs. Construção Ativa -> APRENDER."""

    def construct(self):
        target_dur = get_scene_duration("scene_04", 11.29)
        elapsed = 0.0

        def play_timed(*anims, run_time: float = 1.0, **kwargs):
            nonlocal elapsed
            self.play(*anims, run_time=run_time, **kwargs)
            elapsed += run_time

        def wait_timed(dur: float):
            nonlocal elapsed
            if dur > 0.02:
                self.wait(dur)
                elapsed += dur

        # Background grid + eyebrow
        grid = make_blueprint_grid()
        self.add(grid)
        eyebrow = make_eyebrow("CONSUMO  VS.  CONHECIMENTO")

        # ------------------------------------------------------------------
        # SIDE A: PASSIVE CONSUMPTION (top section, y ~ 3.2 to 5.4)
        # ------------------------------------------------------------------
        passive_title = Text(
            "CONSUMO PASSIVO",
            font=FONT_SANS,
            font_size=24,
            color=MUTED,
            weight="BOLD",
        ).move_to([0, 5.45, 0])

        passive_labels = ["Ler", "Reler", "Destacar", "Copiar"]
        passive_pills = VGroup()
        for i, lbl in enumerate(passive_labels):
            box = RoundedRectangle(
                corner_radius=0.18,
                width=1.82,
                height=0.72,
                fill_color="#0D1730",
                fill_opacity=0.92,
                stroke_color="#334155",
                stroke_width=1.5,
            )
            txt = Text(lbl, font=FONT_SANS, font_size=22, color=MUTED)
            pill = VGroup(box, txt)
            passive_pills.add(pill)
        passive_pills.arrange(RIGHT, buff=0.18).move_to([0, 4.45, 0])

        # Stacked accumulation bars underneath (represents piling up info without connection)
        stack_bars = VGroup()
        for j in range(4):
            bar = RoundedRectangle(
                corner_radius=0.06,
                width=6.8 - j * 0.45,
                height=0.14,
                fill_color="#334155",
                fill_opacity=0.55 - j * 0.08,
                stroke_width=0,
            ).move_to([0, 3.65 - j * 0.24, 0])
            stack_bars.add(bar)

        passive_caption = Text(
            "Acumula informação  ·  Baixa retenção",
            font=FONT_SANS,
            font_size=20,
            color=DIM,
        ).move_to([0, 2.55, 0])

        passive_group = VGroup(passive_title, passive_pills, stack_bars, passive_caption)

        # Beat 1: Show passive consumption piling up
        play_timed(
            FadeIn(eyebrow, shift=DOWN * 0.2),
            FadeIn(passive_title, shift=UP * 0.15),
            LaggedStart(*[FadeIn(p, shift=DOWN * 0.25) for p in passive_pills], lag_ratio=0.14),
            run_time=1.4,
        )
        play_timed(
            LaggedStart(*[FadeIn(b, shift=DOWN * 0.12) for b in stack_bars], lag_ratio=0.12),
            FadeIn(passive_caption),
            run_time=1.0,
        )

        # Subtle horizontal divider
        divider = Line([-3.6, 1.95, 0], [3.6, 1.95, 0], stroke_color=BORDER, stroke_width=1.2, stroke_opacity=0.6)
        play_timed(Create(divider), run_time=0.45)

        # ------------------------------------------------------------------
        # SIDE B: ACTIVE KNOWLEDGE GRAPH (center, y ~ -2.6 to +1.4)
        # ------------------------------------------------------------------
        active_title = Text(
            "CONSTRUÇÃO ATIVA",
            font=FONT_SANS,
            font_size=25,
            color=ACCENT,
            weight="BOLD",
        ).move_to([0, 1.38, 0])

        # 4 connected geometric nodes in a sleek diamond/constellation
        node_specs = [
            ("Compreender", np.array([0.0, 0.35, 0.0])),
            ("Recordar", np.array([-2.35, -0.95, 0.0])),
            ("Resolver", np.array([2.35, -0.95, 0.0])),
            ("Revisar", np.array([0.0, -2.25, 0.0])),
        ]

        node_groups = VGroup()
        node_centers = []
        for lbl, pos in node_specs:
            inner_dot = Dot(radius=0.075, color=ACCENT)
            txt = Text(lbl, font=FONT_SANS, font_size=23, color=WHITE, weight="BOLD")
            content = VGroup(inner_dot, txt).arrange(RIGHT, buff=0.20)
            pill_w = max(2.65, content.width + 0.72)
            outer_glow = RoundedRectangle(
                corner_radius=0.22,
                width=pill_w,
                height=0.86,
                fill_color="#0E1D45",
                fill_opacity=0.96,
                stroke_color=ACCENT,
                stroke_width=2.0,
            )
            content.move_to(outer_glow.get_center())
            ng = VGroup(outer_glow, content).move_to(pos)
            ng.set_z_index(2)
            node_groups.add(ng)
            node_centers.append(pos)

        # Edges connecting all 4 nodes into a knowledge network (rendered cleanly behind pills)
        edge_pairs = [(0, 1), (0, 2), (1, 3), (2, 3), (1, 2), (0, 3)]
        edges = VGroup()
        for a, b in edge_pairs:
            p1, p2 = node_centers[a], node_centers[b]
            line = Line(
                p1,
                p2,
                stroke_color=ACCENT if (a, b) not in ((1, 2), (0, 3)) else PRIMARY,
                stroke_width=2.2 if (a, b) not in ((1, 2), (0, 3)) else 1.5,
                stroke_opacity=0.82 if (a, b) not in ((1, 2), (0, 3)) else 0.45,
            )
            line.set_z_index(0)
            edges.add(line)

        # Dim passive group while bringing active knowledge construction to life
        play_timed(
            passive_group.animate.set_opacity(0.28),
            FadeIn(active_title, shift=UP * 0.15),
            run_time=0.8,
        )

        # Reveal nodes + connect edges dynamically
        play_timed(
            LaggedStart(*[GrowFromCenter(ng) for ng in node_groups], lag_ratio=0.22),
            run_time=1.8,
        )
        play_timed(
            LaggedStart(*[Create(e) for e in edges], lag_ratio=0.12),
            run_time=1.2,
        )

        # Animated light pulses flowing through the knowledge graph
        flashes = [
            ShowPassingFlash(e.copy().set_stroke(WHITE, width=4.5, opacity=1.0), time_width=0.45)
            for e in edges[:4]
        ]
        play_timed(LaggedStart(*flashes, lag_ratio=0.18), run_time=1.35)

        # ------------------------------------------------------------------
        # CLIMAX: Transform into luminous "APRENDER" centerpiece
        # ------------------------------------------------------------------
        aprender_text = Text(
            "APRENDER",
            font=FONT_SANS,
            font_size=76,
            color=WHITE,
            weight="BOLD",
        ).move_to([0, 0.55, 0])

        aprender_sub = Text(
            "É CONSTRUIR CONHECIMENTO ATIVO",
            font=FONT_SANS,
            font_size=22,
            color=ACCENT_SOFT,
            weight="BOLD",
        ).move_to([0, -0.35, 0])

        underline = Line([-2.8, -0.02, 0], [2.8, -0.02, 0], stroke_color=ACCENT, stroke_width=3.5)
        halo_ring = Circle(radius=2.6, stroke_color=PRIMARY, stroke_width=1.8, stroke_opacity=0.35).move_to([0, 0.35, 0])
        halo_ring_outer = Circle(radius=3.3, stroke_color=ACCENT, stroke_width=1.0, stroke_opacity=0.20).move_to([0, 0.35, 0])

        play_timed(
            FadeOut(passive_group, shift=UP * 0.4),
            FadeOut(divider),
            FadeOut(active_title),
            FadeOut(edges),
            FadeOut(node_groups, scale=0.65),
            run_time=0.75,
        )
        play_timed(
            Create(halo_ring),
            Create(halo_ring_outer),
            FadeIn(aprender_text, scale=0.88),
            Create(underline),
            FadeIn(aprender_sub, shift=UP * 0.2),
            run_time=1.15,
        )

        # Hold remaining duration cleanly with subtle ring breathing
        remaining = max(0.1, target_dur - elapsed)
        if remaining > 0.6:
            play_timed(
                halo_ring.animate.scale(1.06).set_stroke(opacity=0.55),
                halo_ring_outer.animate.scale(1.08).set_stroke(opacity=0.30),
                run_time=remaining - 0.15,
                rate_func=rate_functions.there_and_back,
            )
            wait_timed(max(0.0, target_dur - elapsed))
        else:
            wait_timed(remaining)


class Scene05Turn(Scene):
    """Scene 05 — A Virada e a Solução: Chaos aligns into a structured study system."""

    def construct(self):
        target_dur = get_scene_duration("scene_05", 8.50)
        elapsed = 0.0

        def play_timed(*anims, run_time: float = 1.0, **kwargs):
            nonlocal elapsed
            self.play(*anims, run_time=run_time, **kwargs)
            elapsed += run_time

        def wait_timed(dur: float):
            nonlocal elapsed
            if dur > 0.02:
                self.wait(dur)
                elapsed += dur

        grid = make_blueprint_grid()
        self.add(grid)
        eyebrow = make_eyebrow("ESTRUTURA  ·  CLAREZA")

        # ------------------------------------------------------------------
        # BEAT 1: Chaotic scattered study fragments
        # ------------------------------------------------------------------
        rng = random.Random(42)
        chaos_items = VGroup()
        chaos_lines = VGroup()
        chaos_positions = [
            np.array([-2.9, 4.6, 0]),
            np.array([2.4, 5.0, 0]),
            np.array([-1.6, 2.3, 0]),
            np.array([2.9, 1.8, 0]),
            np.array([-2.8, -0.4, 0]),
            np.array([1.9, -1.2, 0]),
            np.array([-0.5, 4.1, 0]),
            np.array([0.8, 0.7, 0]),
            np.array([-1.9, -2.5, 0]),
            np.array([2.3, -2.7, 0]),
        ]
        for i, pos in enumerate(chaos_positions):
            w = rng.uniform(1.1, 2.0)
            h = rng.uniform(0.45, 0.85)
            rect = RoundedRectangle(
                corner_radius=0.12,
                width=w,
                height=h,
                fill_color="#111D38",
                fill_opacity=0.85,
                stroke_color="#475569",
                stroke_width=1.4,
            )
            rect.rotate(rng.uniform(-0.35, 0.35))
            rect.move_to(pos)
            chaos_items.add(rect)

        for a, b in [(0, 2), (1, 3), (2, 4), (3, 5), (6, 7), (4, 8), (5, 9), (0, 6), (7, 3)]:
            ln = DashedLine(
                chaos_positions[a],
                chaos_positions[b],
                stroke_color="#334155",
                stroke_width=1.2,
                stroke_opacity=0.55,
            )
            chaos_lines.add(ln)

        play_timed(
            FadeIn(eyebrow, shift=DOWN * 0.2),
            FadeIn(chaos_lines),
            LaggedStart(*[FadeIn(c, scale=0.85) for c in chaos_items], lag_ratio=0.05),
            run_time=1.05,
        )

        # Gentle uneasy drift
        play_timed(
            chaos_items.animate.shift(UP * 0.12),
            chaos_lines.animate.shift(DOWN * 0.08),
            run_time=0.65,
        )

        # ------------------------------------------------------------------
        # BEAT 2: Magnetize & align into 3 structured study modules
        # ------------------------------------------------------------------
        # Vertical spine axis
        spine = Line([-2.85, 4.3, 0], [-2.85, -1.9, 0], stroke_color=ACCENT, stroke_width=2.5)

        module_specs = [
            ("01", "ORGANIZAR", "o que você precisa aprender", 3.65, 0.88),
            ("02", "IDENTIFICAR", "onde estão suas dificuldades", 1.10, 0.62),
            ("03", "ACOMPANHAR", "sua evolução real", -1.45, 0.94),
        ]

        modules = VGroup()
        progress_fills = []
        for num, title, desc, y_pos, fill_ratio in module_specs:
            card = RoundedRectangle(
                corner_radius=0.24,
                width=6.6,
                height=1.82,
                fill_color=SURFACE,
                fill_opacity=0.95,
                stroke_color=BORDER,
                stroke_width=1.8,
            ).move_to([0.35, y_pos, 0])

            # Node on the left spine
            node = Circle(radius=0.22, fill_color=BG_DEEP, fill_opacity=1.0, stroke_color=ACCENT, stroke_width=2.5)
            node.move_to([-2.85, y_pos, 0])
            node_dot = Dot(radius=0.075, color=ACCENT).move_to([-2.85, y_pos, 0])

            num_txt = Text(num, font=FONT_SANS, font_size=20, color=ACCENT, weight="BOLD").move_to([-2.15, y_pos + 0.42, 0])
            title_txt = Text(title, font=FONT_SANS, font_size=30, color=WHITE, weight="BOLD")
            title_txt.next_to(num_txt, RIGHT, buff=0.24, aligned_edge=DOWN)

            desc_txt = Text(desc, font=FONT_SANS, font_size=21, color=MUTED)
            desc_txt.move_to([0.15, y_pos - 0.06, 0])
            desc_txt.align_to(num_txt, LEFT)

            # Progress bar inside each card
            bar_bg = RoundedRectangle(
                corner_radius=0.07,
                width=5.4,
                height=0.14,
                fill_color="#17284D",
                fill_opacity=1.0,
                stroke_width=0,
            ).move_to([0.35, y_pos - 0.54, 0])
            bar_bg.align_to(num_txt, LEFT)

            bar_fg = RoundedRectangle(
                corner_radius=0.07,
                width=5.4 * fill_ratio,
                height=0.14,
                fill_color=PRIMARY if num != "03" else ACCENT,
                fill_opacity=1.0,
                stroke_width=0,
            )
            bar_fg.align_to(bar_bg, LEFT).match_y(bar_bg)
            progress_fills.append(bar_fg)

            mod = VGroup(card, node, node_dot, num_txt, title_txt, desc_txt, bar_bg)
            modules.add(mod)

        # Sweep chaos into structured modules
        play_timed(
            FadeOut(chaos_lines, run_time=0.6),
            FadeOut(chaos_items, scale=0.4, shift=ORIGIN, run_time=0.7),
            Create(spine),
            run_time=0.85,
        )

        for idx, (mod, pfill) in enumerate(zip(modules, progress_fills)):
            play_timed(
                FadeIn(mod, shift=RIGHT * 0.35),
                GrowFromCenter(pfill, point_color=ACCENT),
                run_time=1.05,
            )

        # ------------------------------------------------------------------
        # BEAT 3: Clean system frame + subtle Fokar brand convergence
        # ------------------------------------------------------------------
        frame = RoundedRectangle(
            corner_radius=0.38,
            width=7.75,
            height=7.55,
            fill_opacity=0.0,
            stroke_color=PRIMARY,
            stroke_width=2.4,
            stroke_opacity=0.85,
        ).move_to([0.05, 1.1, 0])

        # Evolution sparkline in the bottom card
        spark_pts = [
            np.array([1.75, -1.60, 0]),
            np.array([2.20, -1.35, 0]),
            np.array([2.65, -1.45, 0]),
            np.array([3.10, -1.05, 0]),
        ]
        spark = VMobject(stroke_color=ACCENT, stroke_width=3.2)
        spark.set_points_smoothly(spark_pts)
        spark_dot = Dot(spark_pts[-1], radius=0.08, color=WHITE)

        play_timed(
            Create(frame),
            Create(spark),
            FadeIn(spark_dot, scale=0.5),
            run_time=1.15,
        )

        # Subtle luminous pulse along the spine & frame before handing off to Scene 06
        remaining = max(0.1, target_dur - elapsed)
        pulse_time = min(1.3, max(0.4, remaining - 0.15))
        play_timed(
            ShowPassingFlash(frame.copy().set_stroke(ACCENT, width=4.5, opacity=1.0), time_width=0.35),
            ShowPassingFlash(spine.copy().set_stroke(WHITE, width=4.5, opacity=1.0), time_width=0.45),
            run_time=pulse_time,
        )
        wait_timed(max(0.0, target_dur - elapsed))
