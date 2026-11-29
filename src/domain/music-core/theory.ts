/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Music Theory Engine: Notes, Frequencies, MIDI conversions, Scales, Chords, and Transposition

export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;
export type NoteName = typeof NOTE_NAMES[number];

export const A4_FREQ = 440;
export const A4_MIDI = 69;

/**
 * Converte número MIDI para frequência (A4 = 440Hz)
 * f = 440 * 2^((n - 69) / 12)
 */
export function midiToFreq(midiNote: number): number {
  return A4_FREQ * Math.pow(2, (midiNote - A4_MIDI) / 12);
}

/**
 * Converte frequência para o número MIDI mais próximo
 */
export function freqToMidi(freq: number): number {
  if (freq <= 0) return 0;
  return Math.round(12 * Math.log2(freq / A4_FREQ) + A4_MIDI);
}

/**
 * Obtém nome da nota e oitava a partir de uma frequência
 */
export function freqToNote(freq: number): { note: string; octave: number; midi: number; cents: number } {
  if (freq <= 0) return { note: 'C', octave: 4, midi: 60, cents: 0 };
  const exactMidi = 12 * Math.log2(freq / A4_FREQ) + A4_MIDI;
  const midi = Math.round(exactMidi);
  const cents = Math.round(1200 * (exactMidi - midi));
  const noteIndex = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  return {
    note: NOTE_NAMES[noteIndex],
    octave,
    midi,
    cents,
  };
}

export interface ScaleDefinition {
  name: string;
  intervals: number[]; // semitons a partir da tônica
}

export const SCALES: Record<string, ScaleDefinition> = {
  major: { name: 'Maior (Jônica)', intervals: [0, 2, 4, 5, 7, 9, 11] },
  natural_minor: { name: 'Menor Natural (Eólica)', intervals: [0, 2, 3, 5, 7, 8, 10] },
  harmonic_minor: { name: 'Menor Harmônica', intervals: [0, 2, 3, 5, 7, 8, 11] },
  pentatonic_major: { name: 'Pentatônica Maior', intervals: [0, 2, 4, 7, 9] },
  pentatonic_minor: { name: 'Pentatônica Menor', intervals: [0, 3, 5, 7, 10] },
  blues: { name: 'Blues', intervals: [0, 3, 5, 6, 7, 10] },
};

export interface ChordDefinition {
  name: string;
  intervals: number[];
}

export const CHORDS: Record<string, ChordDefinition> = {
  major: { name: 'Maior', intervals: [0, 4, 7] },
  minor: { name: 'Menor', intervals: [0, 3, 7] },
  diminished: { name: 'Diminuto', intervals: [0, 3, 6] },
  augmented: { name: 'Aumentado', intervals: [0, 4, 8] },
  maj7: { name: 'Com Sétima Maior (Maj7)', intervals: [0, 4, 7, 11] },
  m7: { name: 'Menor com Sétima (m7)', intervals: [0, 3, 7, 10] },
  dom7: { name: 'Com Sétima da Dominante (7)', intervals: [0, 4, 7, 10] },
};

export function getChordNotes(rootNoteIndex: number, chordType: string): string[] {
  const chord = CHORDS[chordType] || CHORDS.major;
  return chord.intervals.map(interval => {
    const noteIdx = (rootNoteIndex + interval) % 12;
    return NOTE_NAMES[noteIdx];
  });
}
