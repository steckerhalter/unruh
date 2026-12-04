/**
 * Unruh - Audio & Piezo Microphone Calibration Modal
 * Solves the signal detection challenges of piezo pickups that fail in software like TG.
 * Styled in warm creamy horological bench aesthetic with yellow/brown/khaki accents.
 */

import React, { useEffect, useState } from 'react';
import { AudioSettings, SensorProfile } from '../types/timegrapher';
import { dbToGain, gainToDb } from '../services/audioSettingsStore';
import { X, Mic, Sliders, Volume2, Sparkles } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  settings: AudioSettings;
  /** Apply one changed field immediately (the modal has no Save button). */
  onChange: (patch: Partial<AudioSettings>) => void;
  onReset: () => void;
  currentRms: number;
  currentPeak: number;
  adaptiveThreshold: number;
  snrDb: number | null;
  sensorProfile: SensorProfile | null;
}

export const AudioSettingsModal: React.FC<Props> = ({
  isOpen,
  onClose,
  settings,
  onChange,
  onReset,
  currentRms,
  currentPeak,
  adaptiveThreshold,
  snrDb,
  sensorProfile,
}) => {
  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);

  useEffect(() => {
    if (isOpen) {
      navigator.mediaDevices.enumerateDevices().then((devices) => {
        const audioInputs = devices.filter((d) => d.kind === 'audioinput');
        setAudioDevices(audioInputs);
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Convert linear peak to percentage for VU meter
  const gainDb = Math.round(gainToDb(settings.gainMultiplier));
  const peakPct = Math.min(100, Math.round(currentPeak * 100));
  // The bar clamps at 100 %, so a clipped input (peak 1.03) used to look
  // exactly like a loud-but-clean one. A clipped click has a flat top, which
  // moves the "loudest sample" pick and hides the real burst shape, so it is
  // worth calling out explicitly.
  const clipping = currentPeak >= 0.99;
  const threshPct = Math.min(
    100,
    Math.round((settings.autoThreshold ? adaptiveThreshold : settings.sensitivityThreshold) * 100)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-xl bg-white border border-[#ded5c5] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#ded5c5] bg-[#faf7f0]">
          <div className="flex items-center gap-2.5">
            <Sliders className="w-4 h-4 text-[#78350f]" />
            <div>
              <h2 className="font-semibold text-stone-900 font-display text-sm">
                Acoustic & Piezo Pickup Calibration
              </h2>
              <p className="text-[11px] text-stone-500 font-mono">
                DSP filtering and trigger sensitivity for mechanical watch escapements
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-[#f5f0e4] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 overflow-y-auto max-h-[75vh]">
          {/* Live Signal Level & Trigger VU Meter */}
          <div className="p-3 bg-[#faf7f0] rounded-xl border border-[#ded5c5] space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-stone-600 flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-[#78350f]" /> Live Signal Peak:
              </span>
              <span className="text-stone-800">
                Peak:{' '}
                <strong className={clipping ? 'text-rose-700' : 'text-[#92400e]'}>
                  {Math.round(currentPeak * 100)}%
                </strong>
                {clipping && (
                  // Inline, no padding: the modal is vertically centred, so an
                  // element that changes the row height makes the whole panel
                  // jump as the level crosses full scale.
                  <span
                    className="ml-1 font-bold text-rose-700"
                    title="Input is over full scale: the click tops are flattened. Lower the gain (or move the pickup back) until the peak sits at 60-80 %; raising the threshold does not help."
                  >
                    CLIP
                  </span>
                )}{' '}
                · Trigger at: <strong className="text-amber-800">{threshPct}%</strong>
              </span>
            </div>

            {/* Visual VU Meter Bar */}
            <div className="relative w-full h-4 bg-[#eee8db] rounded-md overflow-hidden border border-[#ded5c5]">
              {/* Peak fill */}
              <div
                className={`h-full transition-all duration-75 ${
                  clipping
                    ? 'bg-rose-500'
                    : peakPct >= threshPct
                      ? 'bg-gradient-to-r from-[#b45309] to-emerald-600'
                      : 'bg-stone-400'
                }`}
                style={{ width: `${peakPct}%` }}
              />

              {/* Threshold line */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-amber-600 shadow-xs z-10"
                style={{ left: `${threshPct}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-stone-500">
              <span>0% Silence</span>
              <span className="text-amber-800 font-semibold">▲ Trigger Threshold</span>
              <span>100% Clip</span>
            </div>


            {/* Signal-to-noise: peak over the detector's noise floor. A direct
                piezo needs ~40 dB+ here; ~30 dB means the ADC/preamp, not the
                app, is the limit (digital gain cannot improve it). */}
            <div className="flex items-center justify-between text-[10px] font-mono pt-0.5">
              <span className="text-stone-500">
                SNR (peak / noise floor):
              </span>
              {snrDb === null ? (
                <span className="text-stone-400">—</span>
              ) : (
                <span
                  className={`font-bold ${
                    snrDb >= 40 ? 'text-emerald-700' : snrDb >= 30 ? 'text-amber-700' : 'text-rose-700'
                  }`}
                  title="Below ~30 dB the sub-click timing is limited by the input chain: raise the analog gain or use a 24-bit interface"
                >
                  {snrDb.toFixed(1)} dB
                </span>
              )}
            </div>
          </div>

          {/* Audio Input Device */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-stone-800 flex items-center gap-1.5 font-mono">
              <Mic className="w-3.5 h-3.5 text-[#78350f]" />
              MICROPHONE / PIEZO AUDIO INTERFACE
            </label>
            <select
              value={settings.deviceId}
              onChange={(e) => onChange({ deviceId: e.target.value })}
              className="w-full bg-[#fdfcf9] border border-[#d6ccbb] rounded-lg px-2.5 py-1.5 text-xs text-stone-900 font-mono focus:outline-none focus:border-[#78350f]"
            >
              <option value="default">System Default Input</option>
              {audioDevices.map((dev) => (
                <option key={dev.deviceId} value={dev.deviceId}>
                  {dev.label || `Audio Input (${dev.deviceId.slice(0, 8)}...)`}
                </option>
              ))}
            </select>
            <p className="text-[10px] text-stone-500 font-mono">
              For best watchmaking accuracy, connect a piezo clip microphone or high-gain preamp.
            </p>
          </div>

          {/* Piezo Boost, expressed in dB like any audio gain stage */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-stone-700 font-semibold">Input Gain:</span>
              <span className="text-[#92400e] font-bold">
                {gainDb > 0 ? '+' : ''}
                {gainDb} dB
                <span className="ml-1.5 font-normal text-stone-500">
                  (×{settings.gainMultiplier < 10
                    ? settings.gainMultiplier.toFixed(2)
                    : Math.round(settings.gainMultiplier)})
                </span>
              </span>
            </div>
            <input
              type="range"
              min={-40}
              max={74}
              step={1}
              value={gainDb}
              onChange={(e) => onChange({ gainMultiplier: dbToGain(parseInt(e.target.value, 10)) })}
              className="w-full accent-[#b45309] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-stone-400">
              <span>−40 dB</span>
              <span>0 dB (unity)</span>
              <span>+74 dB</span>
            </div>
            <p className="text-[10px] text-stone-500 font-mono">
              Live input only; recordings are normalised to a fixed peak. Watch the meter —
              if the peak sits above 80 % or shows CLIP, come down a few dB.
            </p>
          </div>

          {/* Escapement Bandpass Filter */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-stone-700 font-semibold">Escapement Pallet Strike Filter:</span>
              <span className="text-[#92400e] font-bold">{settings.bandPassFreq} Hz</span>
            </div>
            <input
              type="range"
              min="2000"
              max="16000"
              step="250"
              value={settings.bandPassFreq}
              onChange={(e) =>
                onChange({ bandPassFreq: parseInt(e.target.value, 10) })
              }
              className="w-full accent-[#b45309] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-stone-400">
              <span>2,000 Hz</span>
              <span>4,500 Hz (default)</span>
              <span>16,000 Hz</span>
            </div>
            <p className="text-[10px] text-stone-500 font-mono">
              Match your sensor: a resonant chamber clicks near 3 kHz, a bare piezo or
              contact mic 8–14 kHz. A filter set too low leaves the detector on the noise floor.
            </p>
            <label className="flex cursor-pointer items-center gap-1.5 text-[10px] font-mono text-stone-600">
              <input
                type="checkbox"
                checked={settings.autoFilter}
                onChange={(e) => onChange({ autoFilter: e.target.checked })}
                className="accent-[#78350f]"
              />
              match the filter to the input automatically (≈7 s sweep at start)
            </label>
            {sensorProfile && (
              <p className="text-[10px] font-mono text-emerald-700">
                Auto: {sensorProfile.bandPassFreq} Hz, high-pass {sensorProfile.highPassCutoff} Hz
                ({sensorProfile.beatsPerSec} beats/s)
              </p>
            )}
          </div>

          {/* High-Pass Cutoff */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-stone-700 font-semibold">Bench Rumble Highpass Cutoff:</span>
              <span className="text-[#92400e] font-bold">{settings.highPassCutoff} Hz</span>
            </div>
            <input
              type="range"
              min="200"
              max="2000"
              step="50"
              value={settings.highPassCutoff}
              onChange={(e) =>
                onChange({ highPassCutoff: parseInt(e.target.value, 10) })
              }
              className="w-full accent-[#b45309] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-stone-400">
              <span>200 Hz</span>
              <span>750 Hz (Eliminates Hum & Table Rumble)</span>
              <span>2,000 Hz</span>
            </div>
          </div>

          {/* Trigger Threshold & Auto-Tracking */}
          <div className="p-3 bg-[#faf7f0] rounded-xl border border-[#ded5c5] space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-stone-800 font-mono flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#b45309]" />
                Adaptive Auto-Threshold
              </label>
              <input
                type="checkbox"
                checked={settings.autoThreshold}
                onChange={(e) => onChange({ autoThreshold: e.target.checked })}
                className="w-4 h-4 accent-[#b45309] rounded cursor-pointer"
              />
            </div>
            <p className="text-[10px] text-stone-500 font-mono">
              Automatically tracks ambient background noise and floats the trigger 3.2x above noise floor.
            </p>

            {!settings.autoThreshold && (
              <div className="space-y-1 pt-1.5 border-t border-[#ded5c5]">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-stone-700">Manual Sensitivity:</span>
                  <span className="text-amber-800 font-bold">
                    {(settings.sensitivityThreshold * 100).toFixed(0)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.02"
                  max="0.6"
                  step="0.01"
                  value={settings.sensitivityThreshold}
                  onChange={(e) =>
                    onChange({ sensitivityThreshold: parseFloat(e.target.value) })
                  }
                  className="w-full accent-[#b45309] cursor-pointer"
                />
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between px-5 py-3 bg-[#faf7f0] border-t border-[#ded5c5]">
          <button
            onClick={onReset}
            className="text-xs font-mono text-stone-600 hover:text-stone-900"
          >
            Reset Defaults
          </button>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono text-stone-500">
              Changes save automatically
            </span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 text-xs font-mono font-bold bg-[#78350f] text-white hover:bg-[#5c2b0c] rounded-lg shadow-xs transition"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
