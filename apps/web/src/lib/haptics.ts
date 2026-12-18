type CapacitorGlobal = {
  isNativePlatform?: () => boolean;
};

export function isNativeCapacitor(): boolean {
  if (typeof window === "undefined") return false;
  const cap = (window as Window & { Capacitor?: CapacitorGlobal }).Capacitor;
  return Boolean(cap?.isNativePlatform?.());
}

let hapticsModulePromise: Promise<typeof import("@capacitor/haptics")> | null =
  null;

function loadHaptics() {
  if (!hapticsModulePromise) {
    hapticsModulePromise = import("@capacitor/haptics");
  }
  return hapticsModulePromise;
}

/** Toque sutil (curtir, seguir, virar flashcard, pausar/retomar). */
export function hapticLight(): void {
  if (!isNativeCapacitor()) return;
  void loadHaptics()
    .then(({ Haptics, ImpactStyle }) =>
      Haptics.impact({ style: ImpactStyle.Light }),
    )
    .catch(() => undefined);
}

/** Toque firme para ações principais (iniciar cronômetro). */
export function hapticMedium(): void {
  if (!isNativeCapacitor()) return;
  void loadHaptics()
    .then(({ Haptics, ImpactStyle }) =>
      Haptics.impact({ style: ImpactStyle.Medium }),
    )
    .catch(() => undefined);
}

/** Vibração de conclusão (finalizar sessão, concluir ciclo Pomodoro, acertar flashcard, concluir aula). */
export function hapticSuccess(): void {
  if (!isNativeCapacitor()) return;
  void loadHaptics()
    .then(({ Haptics, NotificationType }) =>
      Haptics.notification({ type: NotificationType.Success }),
    )
    .catch(() => undefined);
}

/** Vibração de alerta (errar flashcard). */
export function hapticWarning(): void {
  if (!isNativeCapacitor()) return;
  void loadHaptics()
    .then(({ Haptics, NotificationType }) =>
      Haptics.notification({ type: NotificationType.Warning }),
    )
    .catch(() => undefined);
}

/** Micro-vibração de troca de aba ou opção. */
export function hapticSelection(): void {
  if (!isNativeCapacitor()) return;
  void loadHaptics()
    .then(({ Haptics }) => Haptics.selectionChanged())
    .catch(() => undefined);
}
