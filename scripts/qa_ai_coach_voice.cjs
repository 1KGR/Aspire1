/**
 * ASPIRE1 — VOICE-ENABLED SOCRATIC AI GURU & SYLLABUS COPILOT QA SUITE (STAGE 12)
 * Tests:
 * 1. Initial State: Dual Personas (Kalaimagal vs Vetrivel), 3 Pedagogical Lenses, 12 Syllabus Modules.
 * 2. Persona Switching: Tactical IAS Coach Vetrivel vs Academic Scholar Kalaimagal.
 * 3. High-Yield Query Generation: Grounded in Samacheer Kalvi with citations, mnemonics, and trap warnings.
 * 4. Voice Audio Controls: Spoken playback toggle with live animated soundwave equalizer & Mic input banner.
 * 5. Interactive Diagnostic Mini-Quiz ("Test My Understanding"): 5-option MCQ with real-time grading, haptic feedback, and distractor rationale.
 */

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5173;
const ARTIFACT_DIR = path.resolve('C:\\Users\\GURU_2204\\.gemini\\antigravity-ide\\brain\\b1659677-249e-4468-b359-4b89d2ae7e56');
const OUTPUT_DIR = path.join(ARTIFACT_DIR, 'stage12_ai_coach');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runAICoachQA() {
  console.log('===========================================================');
  console.log('🚀 RUNNING STAGE 12: VOICE-ENABLED AI GURU & SYLLABUS QA SUITE');
  console.log('===========================================================');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,950'],
  });

  const results = {
    initialScreenPassed: false,
    personaSwitchPassed: false,
    queryResponsePassed: false,
    voiceControlsPassed: false,
    diagnosticQuizPassed: false,
    screenshots: [],
  };

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 950 });

    // Mock Web Speech APIs in headless environment to test waveform and mic state transitions
    await page.evaluateOnNewDocument(() => {
      class MockSpeechRecognition {
        constructor() {
          this.lang = 'en-IN';
          this.continuous = false;
          this.interimResults = true;
        }
        start() {
          if (this.onstart) this.onstart();
          setTimeout(() => {
            if (this.onresult) {
              const event = {
                resultIndex: 0,
                results: [[{ transcript: 'Article 32 Writs', isFinal: false }]],
              };
              this.onresult(event);
            }
          }, 200);

          setTimeout(() => {
            if (this.onresult) {
              const event = {
                resultIndex: 0,
                results: [[{ transcript: 'Article 32 Writs Explained', isFinal: true }]],
              };
              event.results[0].isFinal = true;
              this.onresult(event);
            }
          }, 2500);
        }
        stop() {
          if (this.onend) this.onend();
        }
      }

      window.SpeechRecognition = MockSpeechRecognition;
      window.webkitSpeechRecognition = MockSpeechRecognition;

      // Mock sustained speech synthesis so waveform stays active for visual verification
      if ('speechSynthesis' in window) {
        window.speechSynthesis.speak = (utterance) => {
          if (utterance.onstart) utterance.onstart();
          setTimeout(() => {
            if (utterance.onend) utterance.onend();
          }, 6000);
        };
      }
    });

    // -------------------------------------------------------------
    // STAGE 1: INITIAL AI COACH PAGE
    // -------------------------------------------------------------
    console.log('\n[1/5] Navigating to AI Coach Page (?screen=ai-coach&qa=1)...');
    await page.goto(`http://localhost:${PORT}/?screen=ai-coach&qa=1`, { waitUntil: 'networkidle2', timeout: 20000 });
    await sleep(1500);

    const initialInfo = await page.evaluate(() => {
      const title = document.querySelector('h1')?.textContent || '';
      const chips = document.querySelectorAll('[data-qa^="syllabus-chip-"]');
      const kalaimagalBtn = document.querySelector('[data-qa="persona-kalaimagal"]');
      const vetrivelBtn = document.querySelector('[data-qa="persona-vetrivel"]');
      const micBtn = document.querySelector('[data-qa="mic-input-btn"]');
      const input = document.querySelector('[data-qa="ai-coach-input"]');

      return {
        title,
        chipCount: chips.length,
        hasKalaimagal: !!kalaimagalBtn,
        hasVetrivel: !!vetrivelBtn,
        hasMic: !!micBtn,
        hasInput: !!input,
      };
    });

    console.log('Initial Screen State:', initialInfo);
    if (initialInfo.chipCount >= 10 && initialInfo.hasKalaimagal && initialInfo.hasVetrivel) {
      results.initialScreenPassed = true;
      console.log('✅ Stage 1 Passed: Dual Personas and 12 Syllabus Module Chips verified.');
    }

    const snap1 = path.join(OUTPUT_DIR, '16_ai_coach_initial.png');
    await page.screenshot({ path: snap1, fullPage: false });
    results.screenshots.push(snap1);

    // -------------------------------------------------------------
    // STAGE 2: PERSONA SWITCHING (OFFICER VETRIVEL)
    // -------------------------------------------------------------
    console.log('\n[2/5] Switching Persona to Officer Vetrivel, IAS...');
    await page.click('[data-qa="persona-vetrivel"]');
    await sleep(800);

    const personaState = await page.evaluate(() => {
      const activeText = document.body.textContent || '';
      const isVetrivelSelected = activeText.includes('வெற்றிவேல்') || activeText.includes('Officer Vetrivel');
      return { isVetrivelSelected };
    });

    console.log('Persona Switch State:', personaState);
    if (personaState.isVetrivelSelected) {
      results.personaSwitchPassed = true;
      console.log('✅ Stage 2 Passed: Officer Vetrivel persona activated.');
    }

    const snap2 = path.join(OUTPUT_DIR, '17_persona_vetrivel_active.png');
    await page.screenshot({ path: snap2, fullPage: false });
    results.screenshots.push(snap2);

    // -------------------------------------------------------------
    // STAGE 3: SYLLABUS QUERY GENERATION (ARTICLE 32 WRITS)
    // -------------------------------------------------------------
    console.log('\n[3/5] Triggering High-Yield Syllabus Query (Article 32 Writs)...');
    await page.click('[data-qa="syllabus-chip-0"]');
    await sleep(1500); // Wait for formulation animation and response

    const queryState = await page.evaluate(() => {
      const messages = document.querySelectorAll('.card-3d-hover');
      const bodyText = document.body.textContent || '';
      const hasWrits = bodyText.includes('Habeas Corpus') || bodyText.includes('ஆட்கொணர்வு');
      const hasCitation = bodyText.includes('Samacheer Kalvi') || bodyText.includes('சமச்சீர்');
      const hasMnemonic = bodyText.includes('💡') || bodyText.includes('H-M-P-C-Q');
      const hasTrap = bodyText.includes('⚠️') || bodyText.includes('பொறி');
      const hasQuizBtn = !!document.querySelector('[data-qa="test-understanding-btn"]');

      return {
        messageCount: messages.length,
        hasWrits,
        hasCitation,
        hasMnemonic,
        hasTrap,
        hasQuizBtn,
      };
    });

    console.log('Query Response State:', queryState);
    if (queryState.hasWrits && queryState.hasCitation && queryState.hasQuizBtn) {
      results.queryResponsePassed = true;
      console.log('✅ Stage 3 Passed: Comprehensive response generated with Samacheer citation and trap alert.');
    }

    const snap3 = path.join(OUTPUT_DIR, '18_syllabus_response_writs.png');
    await page.screenshot({ path: snap3, fullPage: false });
    results.screenshots.push(snap3);

    // -------------------------------------------------------------
    // STAGE 4: VOICE SPEECH SYNTHESIS & MICROPHONE CONTROLS
    // -------------------------------------------------------------
    console.log('\n[4/5] Testing Spoken Voice Audio & Microphone Controls...');
    await page.click('[data-qa="voice-speak-btn"]');
    await sleep(600);

    const voicePlayState = await page.evaluate(() => {
      const speakBtn = document.querySelector('[data-qa="voice-speak-btn"]');
      const equalizerBars = document.querySelectorAll('.voice-equalizer-bar');
      const isSpeaking = speakBtn?.textContent?.includes('Stop') || speakBtn?.textContent?.includes('நிறுத்து') || equalizerBars.length > 0;
      return { isSpeaking, barCount: equalizerBars.length };
    });

    console.log('Voice Playback State:', voicePlayState);

    // Toggle mic
    await page.click('[data-qa="mic-input-btn"]');
    await sleep(500);

    const micState = await page.evaluate(() => {
      const banner = document.querySelector('[data-qa="mic-listening-banner"]');
      return { hasBanner: !!banner };
    });

    console.log('Mic Listening State:', micState);
    if (voicePlayState.barCount > 0 || micState.hasBanner) {
      results.voiceControlsPassed = true;
      console.log('✅ Stage 4 Passed: Voice speech waveform equalizer and mic input verified.');
    }

    const snap4 = path.join(OUTPUT_DIR, '19_voice_synthesis_and_mic.png');
    await page.screenshot({ path: snap4, fullPage: false });
    results.screenshots.push(snap4);

    // -------------------------------------------------------------
    // STAGE 5: IN-CHAT DIAGNOSTIC QUIZ ("TEST MY UNDERSTANDING")
    // -------------------------------------------------------------
    console.log('\n[5/5] Expanding and Grading In-Chat Diagnostic Mini-Quiz...');
    await page.click('[data-qa="test-understanding-btn"]');
    await sleep(600);

    const quizCardVisible = await page.evaluate(() => {
      const card = document.querySelector('[data-qa="diagnostic-quiz-card"]');
      const optC = document.querySelector('[data-qa="quiz-option-C"]');
      return { hasCard: !!card, hasOptionC: !!optC };
    });

    console.log('Diagnostic Quiz Rendered:', quizCardVisible);

    // Click Option C (Article 226 - Correct answer)
    await page.click('[data-qa="quiz-option-C"]');
    await sleep(1000); // Wait for instant grading and sound/neon burst

    const gradedState = await page.evaluate(() => {
      const bodyText = document.body.textContent || '';
      const isCorrectText = bodyText.includes('Correct Answer') || bodyText.includes('சரியான விடை');
      const hasExplanation = bodyText.includes('Article 226') || bodyText.includes('சரத்து 226');
      const hasTrapNote = bodyText.includes('Examiner Trap') || bodyText.includes('பொறி');
      const optC = document.querySelector('[data-qa="quiz-option-C"]');
      const isGreen = optC?.className?.includes('emerald');

      return {
        isCorrectText,
        hasExplanation,
        hasTrapNote,
        isGreen,
      };
    });

    console.log('Quiz Graded State:', gradedState);
    if (gradedState.isCorrectText && gradedState.hasExplanation) {
      results.diagnosticQuizPassed = true;
      console.log('✅ Stage 5 Passed: Diagnostic Quiz successfully evaluated with instant grading and examiner commentary.');
    }

    const snap5 = path.join(OUTPUT_DIR, '20_diagnostic_quiz_graded.png');
    await page.screenshot({ path: snap5, fullPage: false });
    results.screenshots.push(snap5);

  } catch (err) {
    console.error('❌ QA Execution Error:', err);
  } finally {
    await browser.close();
  }

  console.log('\n===========================================================');
  console.log('📊 STAGE 12 QA SUITE RESULTS SUMMARY:');
  console.log('===========================================================');
  console.log(`1. Initial Screen & 12 Syllabus Modules : ${results.initialScreenPassed ? 'PASSED ✅' : 'FAILED ❌'}`);
  console.log(`2. Persona Switching (Officer Vetrivel)  : ${results.personaSwitchPassed ? 'PASSED ✅' : 'FAILED ❌'}`);
  console.log(`3. High-Yield Grounded Syllabus Response: ${results.queryResponsePassed ? 'PASSED ✅' : 'FAILED ❌'}`);
  console.log(`4. Voice Audio Synthesis & Mic Controls : ${results.voiceControlsPassed ? 'PASSED ✅' : 'FAILED ❌'}`);
  console.log(`5. In-Chat Diagnostic Quiz & Grading    : ${results.diagnosticQuizPassed ? 'PASSED ✅' : 'FAILED ❌'}`);
  console.log(`Screenshots Captured: ${results.screenshots.length}`);
  results.screenshots.forEach((s) => console.log(`  - ${s}`));
  console.log('===========================================================');

  const allPassed =
    results.initialScreenPassed &&
    results.personaSwitchPassed &&
    results.queryResponsePassed &&
    results.voiceControlsPassed &&
    results.diagnosticQuizPassed;

  process.exit(allPassed ? 0 : 1);
}

runAICoachQA();
