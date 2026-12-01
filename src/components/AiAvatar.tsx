import { useEffect, useRef, useState } from 'react';
import { Mic, Square, Volume2 } from 'lucide-react';
import { Avatar3D } from './Avatar3D';
import { TiltCard } from './TiltCard';
import { PROFILE } from '../data/resume';

const AVATAR_SCRIPT =
  `Hey, I'm ${PROFILE.name}. I'm a Full Stack and Backend AI Software Engineer based in Mumbai with over 3 years of experience. ` +
  `At OneHealthAssist, I build Python medical-report OCR and extraction pipelines with OpenAI LLMs, PostgreSQL, Redis, and Celery—cutting API costs by 50 to 60 percent. ` +
  `I also architect event-driven Kafka microservices, cross-platform React Native apps, and containerized Docker deployments. ` +
  `Let's build something resilient together.`;

interface AiAvatarProps {
  isMotionPaused: boolean;
}

export function AiAvatar({ isMotionPaused }: AiAvatarProps) {
  const hasVideo = Boolean(PROFILE.avatarVideoFile);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioLevelRef = useRef<number>(0);
  const frequencyDataRef = useRef<Uint8Array | null>(null);
  const rafRef = useRef<number>(0);

  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [progressPct, setProgressPct] = useState(0);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopSpeaking = () => {
    cancelAnimationFrame(rafRef.current);
    audioLevelRef.current = 0;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setProgressPct(0);
  };

  const pumpAnalyser = () => {
    const analyser = analyserRef.current;
    const freqData = frequencyDataRef.current;
    if (analyser && freqData) {
      analyser.getByteFrequencyData(freqData as Uint8Array<ArrayBuffer>);
      let sum = 0;
      const sampleCount = Math.floor(freqData.length * 0.5);
      for (let i = 0; i < sampleCount; i++) {
        sum += freqData[i];
      }
      audioLevelRef.current = sum / (sampleCount * 255);
    }
    if (audioRef.current && audioRef.current.duration > 0) {
      setProgressPct(audioRef.current.currentTime / audioRef.current.duration);
    }
    rafRef.current = requestAnimationFrame(pumpAnalyser);
  };

  const startSpeaking = async () => {
    stopSpeaking();

    try {
      if (!audioRef.current) {
        const audio = new Audio(`${import.meta.env.BASE_URL}naman-intro.m4a`);
        audio.crossOrigin = 'anonymous';
        audioRef.current = audio;

        audio.addEventListener('ended', () => {
          cancelAnimationFrame(rafRef.current);
          audioLevelRef.current = 0;
          setIsSpeaking(false);
          setProgressPct(0);
        });
      }

      // Connect Web Audio Analyser for real-time 3D spectrum halo
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const source = ctx.createMediaElementSource(audioRef.current);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 128;
        source.connect(analyser);
        analyser.connect(ctx.destination);

        audioCtxRef.current = ctx;
        analyserRef.current = analyser;
        frequencyDataRef.current = new Uint8Array(analyser.frequencyBinCount);
      }

      if (audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume();
      }

      setIsSpeaking(true);
      await audioRef.current.play();
      pumpAnalyser();
    } catch {
      // Natural fallback via Web Speech API if audio element is blocked
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(AVATAR_SCRIPT);
        utterance.pitch = 0.95;
        utterance.rate = 0.96;
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        setIsSpeaking(true);
        window.speechSynthesis.speak(utterance);
      } else {
        setIsSpeaking(false);
      }
    }
  };

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      void startSpeaking();
    }
  };

  const charIdx = Math.floor(progressPct * AVATAR_SCRIPT.length);
  const captionPreview = isSpeaking
    ? AVATAR_SCRIPT.slice(Math.max(0, charIdx - 12), charIdx + 76).trim()
    : '3D AI Avatar ready — tap to hear my natural voice intro.';

  return (
    <div className="hero-portrait-wrap">
      <TiltCard
        className={`portrait-stage avatar-stage ${isSpeaking ? 'is-speaking' : ''}`}
        disabled={isMotionPaused}
      >
        <div
          className="avatar-pc-bg"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}pc-code-bg.jpg)` }}
          aria-hidden="true"
        />
        <div className="portrait-aura" aria-hidden="true" />
        <div className="avatar-holo-grid" aria-hidden="true" />

        <div className="avatar-status-bar">
          <span className="avatar-live-dot" aria-hidden="true" />
          <span>
            3D AI AVATAR ·{' '}
            {hasVideo
              ? isVideoPlaying
                ? 'PLAYING VIDEO'
                : 'VIDEO READY'
              : isSpeaking
                ? 'SPEAKING'
                : 'ONLINE'}
          </span>
        </div>

        {hasVideo ? (
          <video
            ref={videoRef}
            src={`${import.meta.env.BASE_URL}${PROFILE.avatarVideoFile}`}
            poster={`${import.meta.env.BASE_URL}naman-cutout.png`}
            controls
            playsInline
            onPlay={() => setIsVideoPlaying(true)}
            onPause={() => setIsVideoPlaying(false)}
            onEnded={() => setIsVideoPlaying(false)}
            className="avatar-video"
          />
        ) : (
          <Avatar3D
            isSpeaking={isSpeaking}
            isMotionPaused={isMotionPaused}
            audioLevelRef={audioLevelRef}
            frequencyDataRef={frequencyDataRef}
          />
        )}

        {!hasVideo && (
          <div className="avatar-controls-panel">
            <p className="avatar-caption" aria-live="polite">
              {isSpeaking ? `“${captionPreview}…”` : captionPreview}
            </p>

            <button
              type="button"
              className={`avatar-speak-btn ${isSpeaking ? 'is-speaking' : ''}`}
              onClick={handleToggleSpeak}
            >
              {isSpeaking ? (
                <>
                  <Square size={15} aria-hidden="true" />
                  <span>Stop 3D Avatar</span>
                </>
              ) : (
                <>
                  <Volume2 size={16} aria-hidden="true" />
                  <span>Speak as 3D Naman</span>
                  <Mic size={14} className="avatar-mic-hint" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </TiltCard>
    </div>
  );
}
