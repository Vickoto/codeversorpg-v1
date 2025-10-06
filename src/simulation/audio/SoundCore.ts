export class SoundCore {
  private static sounds: Record<string, HTMLAudioElement> = {};
  private static enabled = true;

  static register(name: string, src: string) {
    if (!this.sounds[name]) {
      this.sounds[name] = new Audio(src);
    }
  }

  static play(name: string) {
    if (this.enabled && this.sounds[name]) {
      this.sounds[name].currentTime = 0;
      this.sounds[name].play().catch(() => {});
    }
  }

  static toggle(state: boolean) {
    this.enabled = state;
  }
}
