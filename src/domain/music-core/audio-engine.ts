/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { logger } from '../../shared/utils/logger';

export class AudioEngineManager {
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private microphoneStream: MediaStream | null = null;
  private microphoneSource: MediaStreamAudioSourceNode | null = null;
  private isListening = false;

  public async initContext(): Promise<AudioContext> {
    if (!this.audioContext) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioContext = new AudioContextClass();
    }
    if (this.audioContext.state === 'suspended') {
      await this.audioContext.resume();
    }
    return this.audioContext;
  }

  public async startMicrophone(onPitchDetected: (freq: number) => void): Promise<boolean> {
    try {
      const ctx = await this.initContext();
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('getUserMedia não suportado neste navegador.');
      }

      this.microphoneStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      this.microphoneSource = ctx.createMediaStreamSource(this.microphoneStream);
      this.analyser = ctx.createAnalyser();
      this.analyser.fftSize = 2048;
      
      this.microphoneSource.connect(this.analyser);
      this.isListening = true;

      this.detectPitchLoop(onPitchDetected);
      logger.info('Captura de microfone iniciada com sucesso', 'AudioEngine');
      return true;
    } catch (err) {
      logger.error('Erro ao iniciar microfone', 'AudioEngine', { error: String(err) });
      return false;
    }
  }

  private detectPitchLoop(onPitchDetected: (freq: number) => void) {
    if (!this.isListening || !this.analyser || !this.audioContext) return;

    const bufferLength = this.analyser.fftSize;
    const buffer = new Float32Array(bufferLength);
    this.analyser.getFloatTimeDomainData(buffer);

    // Algoritmo simplificado de autocorrelação para detecção de frequência
    const freq = this.autoCorrelate(buffer, this.audioContext.sampleRate);
    if (freq > 0) {
      onPitchDetected(freq);
    }

    requestAnimationFrame(() => this.detectPitchLoop(onPitchDetected));
  }

  private autoCorrelate(buffer: Float32Array, sampleRate: number): number {
    const SIZE = buffer.length;
    let sumSquares = 0;
    for (let i = 0; i < SIZE; i++) {
      sumSquares += buffer[i] * buffer[i];
    }
    const rootMeanSquare = Math.sqrt(sumSquares / SIZE);
    if (rootMeanSquare < 0.01) {
      return -1; // Sinal muito fraco / silêncio
    }

    let r1 = 0;
    let r2 = SIZE - 1;
    const threshold = 0.2;

    for (let i = 0; i < SIZE / 2; i++) {
      if (Math.abs(buffer[i]) < threshold) {
        r1 = i;
        break;
      }
    }

    for (let i = 1; i < SIZE / 2; i++) {
      if (Math.abs(buffer[SIZE - i]) < threshold) {
        r2 = SIZE - i;
        break;
      }
    }

    const trimmedBuffer = buffer.slice(r1, r2);
    const c = new Float32Array(trimmedBuffer.length);
    for (let i = 0; i < trimmedBuffer.length; i++) {
      for (let j = 0; j < trimmedBuffer.length - i; j++) {
        c[i] = c[i] + trimmedBuffer[j] * trimmedBuffer[j + i];
      }
    }

    let d = 0;
    while (c[d] > c[d + 1]) d++;
    let maxval = -1;
    let maxpos = -1;
    for (let i = d; i < trimmedBuffer.length; i++) {
      if (c[i] > maxval) {
        maxval = c[i];
        maxpos = i;
      }
    }

    let T0 = maxpos;
    const x1 = c[T0 - 1];
    const x2 = c[T0];
    const x3 = c[T0 + 1];
    const a = (x1 + x3 - 2 * x2) / 2;
    const b = (x3 - x1) / 2;
    if (a) {
      T0 = T0 - b / (2 * a);
    }

    return sampleRate / T0;
  }

  public playClick(frequency: number = 1000, duration: number = 0.05) {
    this.initContext().then(ctx => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      gain.gain.setValueAtTime(1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    });
  }

  public stopMicrophone() {
    this.isListening = false;
    if (this.microphoneStream) {
      this.microphoneStream.getTracks().forEach(track => track.stop());
      this.microphoneStream = null;
    }
    if (this.audioContext && this.audioContext.state !== 'closed') {
      this.audioContext.close();
      this.audioContext = null;
    }
    logger.info('Captura de microfone encerrada com segurança', 'AudioEngine');
  }
}

export const audioEngine = new AudioEngineManager();
