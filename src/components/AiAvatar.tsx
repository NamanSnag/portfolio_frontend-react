import { useEffect, useRef, useState } from 'react';
import { Mic, Square, Volume2 } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { PROFILE } from '../data/resume';

interface VoicePreset {
  id: 'heavy' | 'studio' | 'natural';
  label: string;
  pitch: number;
  rate: number;
}

const VOICE_PRESETS: VoicePreset[] = [
  { id: 'heavy', label: 'Heavy Bass', pitch: 0.72, rate: 0.92 },
  { id: 'studio', label: 'Deep Studio', pitch: 0.82, rate: 0.96 },
  { id: 'natural', label: 'Natural', pitch: 0.98, rate: 1.0 },
];

const AVATAR_SCRIPT =
  `Hey, I'm ${PROFILE.name}. I'm a Full Stack and Backend AI Software Engineer based in Mumbai with over 3 years of experience. ` +
  `At OneHealthAssist, I build Python medical-report OCR and extraction pipelines with OpenAI LLMs, PostgreSQL, Redis, and Celery—cutting API costs by 50 to 60 percent. ` +
  `I also architect event-driven Kafka microservices, cross-platform React Native apps, and containerized Docker deployments. ` +
  `Let's build something resilient together.`;

const HEAVY_VOICE_NAMES = [
  'daniel',
  'alex',
  'aaron',
  'arthur',
  'rishi',
  'david',
  'mark',
  'george',
  'male',
  'guy',
  'ryan',
  'fred',
];

function pickHeavyVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const english = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  for (const hint of HEAVY_VOICE_NAMES) {
    const match = english.find((v) => v.name.toLowerCase().includes(hint));
    if (match) return match;
  }
  return english.find((v) => v.localService) ?? english[0] ?? voices[0];
}

interface AiAvatarProps {
  isMotionPaused: boolean;
}

export function AiAvatar({ isMotionPaused }: AiAvatarProps) {
  const hasVideo = Boolean(PROFILE.avatarVideoFile);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isSupported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [presetId, setPresetId] = useState<VoicePreset['id']>('heavy');
  const [spokenIndex, setSpokenIndex] = useState<number>(0);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (!isSupported) return;

    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [isSupported]);

  const stopSpeaking = () => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setSpokenIndex(0);
  };

  const startSpeaking = (selectedPresetId: VoicePreset['id'] = presetId) => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();

    const preset = VOICE_PRESETS.find((p) => p.id === selectedPresetId) ?? VOICE_PRESETS[0];
    const utterance = new SpeechSynthesisUtterance(AVATAR_SCRIPT);
    utterance.pitch = preset.pitch;
    utterance.rate = preset.rate;
    utterance.volume = 1.0;

    const voices = voicesRef.current.length
      ? voicesRef.current
      : window.speechSynthesis.getVoices();
    const voice = pickHeavyVoice(voices);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onboundary = (event) => {
      if (typeof event.charIndex === 'number') {
        setSpokenIndex(event.charIndex);
      }
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      setSpokenIndex(0);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setSpokenIndex(0);
    };

    setSpokenIndex(0);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      startSpeaking(presetId);
    }
  };

  const handlePresetChange = (nextId: VoicePreset['id']) => {
    setPresetId(nextId);
    if (isSpeaking) {
      startSpeaking(nextId);
    }
  };

  // Show a short live caption window around the current spoken word
  const captionPreview = isSpeaking
    ? AVATAR_SCRIPT.slice(Math.max(0, spokenIndex - 12), spokenIndex + 78).trim()
    : 'AI Avatar ready — tap to hear my intro in Heavy Bass voice.';

  return (
    <div className="hero-portrait-wrap">
      <TiltCard
        className={`portrait-stage avatar-stage ${isSpeaking ? 'is-speaking' : ''}`}
        disabled={isMotionPaused}
      >
        <div className="portrait-aura" aria-hidden="true" />
        <div className="portrait-ring" aria-hidden="true" />
        <div className="avatar-holo-grid" aria-hidden="true" />

        <div className="avatar-status-bar">
          <span className="avatar-live-dot" aria-hidden="true" />
          <span>
            AI AVATAR · {hasVideo ? (isVideoPlaying ? 'PLAYING VIDEO' : 'VIDEO READY') : isSpeaking ? 'SPEAKING' : 'ONLINE'}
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
          <img
            src={`${import.meta.env.BASE_URL}naman-cutout.png`}
            alt="AI Avatar of Naman Suresh Nag"
            width={559}
            height={760}
            fetchPriority="high"
            decoding="async"
            className={`portrait-cutout avatar-cutout ${isSpeaking ? 'is-speaking' : ''}`}
          />
        )}

        {!hasVideo && (
          <>
            {/* Audio-reactive waveform bars */}
            <div className={`avatar-waveform ${isSpeaking ? 'is-speaking' : ''}`} aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="avatar-controls-panel">
              <p className="avatar-caption" aria-live="polite">
                {isSpeaking ? `“${captionPreview}…”` : captionPreview}
              </p>

              {isSupported && (
                <>
                  <div className="voice-pack-row" role="group" aria-label="Voice pack preset">
                    {VOICE_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        className={`voice-chip ${presetId === preset.id ? 'active' : ''}`}
                        aria-pressed={presetId === preset.id}
                        onClick={() => handlePresetChange(preset.id)}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className={`avatar-speak-btn ${isSpeaking ? 'is-speaking' : ''}`}
                    onClick={handleToggleSpeak}
                  >
                    {isSpeaking ? (
                      <>
                        <Square size={15} aria-hidden="true" />
                        <span>Stop Avatar</span>
                      </>
                    ) : (
                      <>
                        <Volume2 size={16} aria-hidden="true" />
                        <span>Speak as AI Naman</span>
                        <Mic size={14} className="avatar-mic-hint" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </TiltCard>
    </div>
  );
}
