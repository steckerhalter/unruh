/**
 * Unruh - audio settings persistence
 *
 * The calibration panel applies changes live and remembers them, the way
 * modern apps do; there is no Save button. Values are sanitised on load so a
 * stale or hand-edited entry can never put the engine into a bad state (a
 * gain of 0 would silently mute the detector, a band-pass of 0 would throw).
 */
import { DEFAULT_AUDIO_SETTINGS } from '../config/defaults';
import type { AudioSettings } from '../types/timegrapher';

const STORAGE_KEY = 'chronoscope_audio_settings_v1';

const clamp = (v: unknown, lo: number, hi: number, fallback: number): number =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : fallback;

/** Merge stored values over the defaults, keeping every field in range. */
export function loadAudioSettings(): AudioSettings {
  const d = DEFAULT_AUDIO_SETTINGS;
  let raw: Partial<AudioSettings> = {};
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) raw = JSON.parse(stored) as Partial<AudioSettings>;
  } catch {
    /* private mode / corrupt entry: fall back to defaults */
  }
  return {
    deviceId: typeof raw.deviceId === 'string' ? raw.deviceId : d.deviceId,
    autoFilter: raw.autoFilter === true,
    // 0.01x .. 5000x: below that the signal is gone, above it a click can
    // overflow float32 once it reaches the analyser.
    gainMultiplier: clamp(raw.gainMultiplier, 0.01, 5000, d.gainMultiplier),
    highPassCutoff: clamp(raw.highPassCutoff, 200, 2000, d.highPassCutoff),
    bandPassFreq: clamp(raw.bandPassFreq, 2000, 16000, d.bandPassFreq),
    sensitivityThreshold: clamp(raw.sensitivityThreshold, 0.02, 0.8, d.sensitivityThreshold),
    autoThreshold: raw.autoThreshold !== false,
    lockoutRatio: clamp(raw.lockoutRatio, 0.5, 0.75, d.lockoutRatio),
    noiseGate: clamp(raw.noiseGate, 0, 0.5, d.noiseGate),
    warmUpDelay: clamp(raw.warmUpDelay, 0, 10, d.warmUpDelay),
    debug: raw.debug === true,
  };
}

export function saveAudioSettings(settings: AudioSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    /* private mode / quota: the session still works, it just won't persist */
  }
}

/** dB <-> linear gain, so the slider can be labelled the way audio gear is. */
export const gainToDb = (multiplier: number): number => 20 * Math.log10(Math.max(1e-4, multiplier));
export const dbToGain = (db: number): number => Math.pow(10, db / 20);
