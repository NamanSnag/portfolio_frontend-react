import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/resume';

const SPOKEN_BIO = `Hi, I'm ${PROFILE.name}, a Full Stack and Backend AI Software Engineer based in Mumbai with over 3 years of experience. Currently at OneHealthAssist, I build Python medical-report OCR and extraction pipelines using OpenAI LLMs, PostgreSQL, Redis, and Celery, and I've reduced OpenAI API costs by 50 to 60 percent through prompt and structured-output optimization. I also architect event-driven Kafka microservices, cross-platform React Native apps for iOS and Android, and containerized Docker deployments. Previously, I built real-time Socket.IO and Redis systems at Sangh, and serverless Azure Functions and Django pipelines at Codemonk. I hold a B.Tech in Computer Science with an 8.87 CGPA, and I'm open to senior backend, AI, and full-stack engineering roles.`;

export function SpeakAboutMe() {
  const [isSupported] = useState(() =>
    typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSupported]);

  if (!isSupported) return null;

  const handleToggle = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(SPOKEN_BIO);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      voices.find((v) => v.lang.startsWith('en') && v.localService) ??
      voices.find((v) => v.lang.startsWith('en'));
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      className={`btn-secondary btn-speak ${isSpeaking ? 'is-speaking' : ''}`}
      onClick={handleToggle}
    >
      {isSpeaking ? (
        <>
          <VolumeX size={16} aria-hidden="true" />
          <span>Stop Speaking</span>
        </>
      ) : (
        <>
          <Volume2 size={16} aria-hidden="true" />
          <span>Speak About Me</span>
        </>
      )}
    </button>
  );
}
