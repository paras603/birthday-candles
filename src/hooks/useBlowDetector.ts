"use client";

import { useRef } from "react";

export function useBlowDetector(onBlow: () => void) {
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const lastBlowTime = useRef<number>(0);
  const animationId = useRef<number>(0);

  const startListening = async () => {
    if (audioContextRef.current) return;

    const audioContext = new AudioContext();
    await audioContext.resume();

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const mic = audioContext.createMediaStreamSource(stream);
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;

    mic.connect(analyser);

    audioContextRef.current = audioContext;
    analyserRef.current = analyser;

    const data = new Uint8Array(analyser.fftSize);

    const detect = () => {
      analyser.getByteTimeDomainData(data);

      const volume =
        data.reduce((sum, v) => sum + Math.abs(v - 128), 0) / data.length;

      const now = Date.now();

      if (volume > 5 && now - lastBlowTime.current > 700) {
        lastBlowTime.current = now;
        onBlow();
      }

      animationId.current = requestAnimationFrame(detect);
    };

    detect();
  };

  return { startListening };
}
