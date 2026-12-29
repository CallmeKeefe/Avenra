/**
 * Unit tests for browser STT and TTS services
 */

import { createSpeechRecognition } from '../lib/stt';
import { createTextToSpeech } from '../lib/tts';

describe('Speech-to-Text and Text-to-Speech Services', () => {
  it('creates speech recognition service object', () => {
    const stt = createSpeechRecognition();
    expect(typeof stt.isSupported).toBe('function');
    expect(typeof stt.startListening).toBe('function');
  });

  it('creates text-to-speech service object', () => {
    const tts = createTextToSpeech();
    expect(typeof tts.isSupported).toBe('function');
    expect(typeof tts.speak).toBe('function');
    expect(typeof tts.stop).toBe('function');
  });
});
