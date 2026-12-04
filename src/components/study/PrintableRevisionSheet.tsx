import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Printer, Copy, Check, X, BookOpen, AlertTriangle, FileText, Compass, Sparkles } from 'lucide-react';
import { arcadeAudio } from '../../services/arcadeAudioService';

export interface RevisionTopicData {
  id: string;
  unitCode: string;
  titleEn: string;
  titleTa: string;
  subjectEn: string;
  subjectTa: string;
  samacheerBook: string;
  corePrinciples: Array<{
    title: string;
    descriptionEn: string;
    descriptionTa: string;
  }>;
  summaryTable: Array<{
    col1: string; // Article / Concept
    col2: string; // Key Provision
    col3: string; // TNPSC Trap / Note
    col4: string; // Samacheer Kalvi Page
  }>;
  pyqTraps: Array<{
    trapEn: string;
    trapTa: string;
    solutionEn: string;
    solutionTa: string;
  }>;
  mindMapNodes: Array<{
    level: number;
    textEn: string;
    textTa: string;
  }>;
}

export const REVISION_TOPICS: RevisionTopicData[] = [
  {
    id: 'fundamental-rights',
    unitCode: 'Unit V: Indian Polity (Part III, Articles 12–35)',
    titleEn: 'Fundamental Rights & Writs Master Cheat Sheet',
    titleTa: 'அடிப்படை உரிமைகள் & நீதிப்பேராணைகள் — 1 பக்கத் திருப்புதல் குறிப்பேடு',
    subjectEn: 'Indian Polity & Constitution',
    subjectTa: 'இந்திய ஆட்சியியல் & அரசியலமைப்பு',
    samacheerBook: 'TNSCERT 10th Std Social Science (Civics), Unit 1: "Indian Constitution", pp. 172–175',
    corePrinciples: [
      {
        title: 'Magna Carta of India',
        descriptionEn: 'Part III is described as the Magna Carta of India. It guarantees 6 categories of fundamental rights.',
        descriptionTa: 'அரசியலமைப்பின் பகுதி III இந்தியாவின் "மகாசாசனம்" (Magna Carta) என அழைக்கப்படுகிறது. இது 6 அடிப்படை உரிமைகளை வழங்குகிறது.',
      },
      {
        title: 'Judicial Review (Art 13)',
        descriptionEn: 'Any law that infringes fundamental rights is deemed void ab initio under Article 13.',
        descriptionTa: 'சரத்து 13-ன் படி, அடிப்படை உரிமைகளுக்கு முரணான எந்த ஒரு சட்டமும் தொடக்கத்திலிருந்தே செல்லாததாகக் கருதப்படும்.',
      },
      {
        title: 'Heart & Soul of Constitution',
        descriptionEn: 'Dr. B.R. Ambedkar termed Article 32 (Right to Constitutional Remedies) as the "Heart and Soul of the Constitution".',
        descriptionTa: 'டாக்டர் பி.ஆர். அம்பேத்கர் சரத்து 32-ஐ அரசியலமைப்பின் "இதயம் மற்றும் ஆன்மா" என வர்ணித்தார்.',
      },
    ],
    summaryTable: [
      {
        col1: 'Right to Equality (Art 14–18)',
        col2: 'Art 14 (Equality before law), Art 17 (Abolition of Untouchability), Art 18 (Abolition of Titles)',
        col3: 'TRAP: Art 17 has NO exceptions. Untouchability Offences Act, 1955 renamed Civil Rights Protection Act.',
        col4: 'Std 10 Civics, p. 172',
      },
      {
        col1: 'Right to Freedom (Art 19–22)',
        col2: 'Art 19 (6 Freedoms), Art 21 (Right to Life & Personal Liberty), Art 21A (Right to Education 6–14 yrs)',
        col3: 'TRAP: Art 20 & 21 CANNOT be suspended even during a National Emergency (44th Amendment Act, 1978).',
        col4: 'Std 10 Civics, p. 173',
      },
      {
        col1: 'Habeas Corpus (ஆட்கொணர்வு)',
        col2: '"To have the body of" — prevents unlawful physical detention by State or private individual',
        col3: 'TRAP: Can be issued against BOTH Public authorities AND Private persons.',
        col4: 'Std 10 Civics, p. 174',
      },
      {
        col1: 'Mandamus (செயலுறுத்தும் பேராணை)',
        col2: '"We Command" — orders a public official to perform their statutory duty',
        col3: 'TRAP: CANNOT be issued against the President, State Governors, or private contracts.',
        col4: 'Std 10 Civics, p. 174',
      },
      {
        col1: 'Quo-Warranto (தகுதிமுறை வினவும்)',
        col2: '"By what authority?" — prevents illegal usurpation of a substantive public office',
        col3: 'TRAP: Can be sought by ANY citizen, not necessarily the aggrieved party (Locus Standi relaxed).',
        col4: 'Std 10 Civics, p. 174',
      },
    ],
    pyqTraps: [
      {
        trapEn: 'Is Right to Property still a Fundamental Right?',
        trapTa: 'சொத்துரிமை இப்போதும் அடிப்படை உரிமையா?',
        solutionEn: 'NO. 44th Amendment Act, 1978 deleted Article 31 and placed it under Article 300A as an ordinary Legal/Constitutional Right.',
        solutionTa: 'இல்லை. 1978-ஆம் ஆண்டின் 44-வது சட்டத்திருத்தம் சரத்து 31-ஐ நீக்கி, சரத்து 300A-ன் கீழ் சாதாரண சட்ட உரிமையாக மாற்றியது.',
      },
      {
        trapEn: 'Who has wider writ jurisdiction: Supreme Court (Art 32) or High Court (Art 226)?',
        trapTa: 'நீதிப்பேராணை அதிகாரத்தில் உச்ச நீதிமன்றமா அல்லது உயர் நீதிமன்றமா யாருக்கு அதிக அதிகாரம் உள்ளது?',
        solutionEn: 'High Court (Art 226). Supreme Court issues writs ONLY for Fundamental Rights; High Court can issue for Fundamental Rights AND ordinary legal rights.',
        solutionTa: 'உயர் நீதிமன்றம் (சரத்து 226). உச்ச நீதிமன்றம் அடிப்படை உரிமைகளுக்கு மட்டுமே பேராணை பிறப்பிக்கலாம்; உயர் நீதிமன்றம் பிற சட்ட உரிமைகளுக்கும் பிறப்பிக்கலாம்.',
      },
      {
        trapEn: 'Which Fundamental Rights are available ONLY to Indian Citizens (not to foreigners)?',
        trapTa: 'இந்தியக் குடிமக்களுக்கு மட்டுமே உரித்தான அடிப்படை உரிமைகள் எவை?',
        solutionEn: 'Articles 15, 16, 19, 29, and 30 are available ONLY to Indian Citizens. Articles 14, 20, 21, 21A, 22, 23, 24, 25, 26, 27, 28 apply to all.',
        solutionTa: 'சரத்துகள் 15, 16, 19, 29 மற்றும் 30 ஆகியவை இந்தியக் குடிமக்களுக்கு மட்டுமே உரித்தானவை.',
      },
    ],
    mindMapNodes: [
      { level: 1, textEn: 'Part III: Fundamental Rights (Articles 12–35)', textTa: 'பகுதி III: அடிப்படை உரிமைகள் (சரத்துகள் 12–35)' },
      { level: 2, textEn: '├─ Equality (Art 14–18): Law • Non-discrimination • Public Jobs • Untouchability • Titles', textTa: '├─ சமத்துவ உரிமை (14–18): சட்டம் • பாகுபாடின்மை • வேலைவாய்ப்பு • தீண்டாமை ஒழிப்பு • பட்டங்கள்' },
      { level: 2, textEn: '├─ Freedom (Art 19–22): Speech, Assembly, Movement, Residence, Trade • Life (Art 21) • RTE (21A)', textTa: '├─ சுதந்திர உரிமை (19–22): பேச்சு, சங்கம், இயக்கம் • வாழ்வுரிமை (21) • கல்வி உரிமை (21A)' },
      { level: 2, textEn: '├─ Against Exploitation (Art 23–24): Human trafficking • Child labour prohibition (<14 yrs)', textTa: '├─ சுரண்டலுக்கு எதிரான உரிமை (23–24): ஆள்கடத்தல் தடை • குழந்தைத் தொழிலாளர் முறை ஒழிப்பு' },
      { level: 2, textEn: '├─ Freedom of Religion (Art 25–28): Conscience • Manage religious affairs • Tax exemption', textTa: '├─ சமய சுதந்திர உரிமை (25–28): மனசாட்சிப்படி வழிபடுதல் • மத நிறுவனங்களை நிர்வகித்தல்' },
      { level: 2, textEn: '├─ Cultural & Educational (Art 29–30): Minority language & script preservation • Institutions', textTa: '├─ கல்வி & கலாச்சார உரிமை (29–30): சிறுபான்மையினர் மொழி, பண்பாடு பாதுகாப்பு' },
      { level: 2, textEn: '└─ Remedies (Art 32 / 226): 5 Writs (Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo-Warranto)', textTa: '└─ அரசியலமைப்பு பரிகார உரிமை (32 / 226): 5 பேராணைகள் (ஆட்கொணர்வு, செயலுறுத்தும், தடையுறுத்தும், ஆவணக்கேட்பு, தகுதிமுறை)' },
    ],
  },

  {
    id: 'directive-principles',
    unitCode: 'Unit V: Indian Polity (Part IV, Articles 36–51)',
    titleEn: 'Directive Principles of State Policy (DPSP) Cheat Sheet',
    titleTa: 'அரசு நெறிமுறைக் கோட்பாடுகள் — 1 பக்கத் திருப்புதல் குறிப்பேடு',
    subjectEn: 'Indian Polity & Constitution',
    subjectTa: 'இந்திய ஆட்சியியல் & அரசியலமைப்பு',
    samacheerBook: 'TNSCERT 10th Std Social Science (Civics), Unit 1: "Indian Constitution", pp. 174–176',
    corePrinciples: [
      {
        title: 'Instrument of Instructions',
        descriptionEn: 'Borrowed from the Irish Constitution (which borrowed from Spanish). Dr. Ambedkar termed them "Novel Features".',
        descriptionTa: 'அயர்லாந்து அரசியலமைப்பிலிருந்து பெறப்பட்டது. டாக்டர் அம்பேத்கர் இதனை அரசியலமைப்பின் "புதுமையான சிறப்பம்சம்" என்றார்.',
      },
      {
        title: 'Non-Justiciable Nature',
        descriptionEn: 'Article 37 explicitly declares DPSPs non-justiciable in courts, but fundamental in the governance of the country.',
        descriptionTa: 'சரத்து 37-ன் படி இவை நீதிமன்றத்தால் கட்டாயப்படுத்த முடியாதவை; ஆனால் நாட்டின் நிர்வாகத்திற்கு அடிப்படையானவை.',
      },
    ],
    summaryTable: [
      {
        col1: 'Article 40 (காந்தியக் கொள்கை)',
        col2: 'Organization of Village Panchayats as units of self-government',
        col3: 'TRAP: Realized by the 73rd Constitutional Amendment Act, 1992.',
        col4: 'Std 10 Civics, p. 175',
      },
      {
        col1: 'Article 44 (தாராளவாதக் கொள்கை)',
        col2: 'Uniform Civil Code (UCC) throughout the territory of India',
        col3: 'TRAP: Goa is the only state in India with a continuous uniform civil code.',
        col4: 'Std 10 Civics, p. 175',
      },
      {
        col1: 'Article 45 & 21A Link',
        col2: 'Early childhood care and education for all children until age 6',
        col3: 'TRAP: 86th Amendment 2002 modified Art 45 and created Art 21A (6–14 yrs compulsory education).',
        col4: 'Std 10 Civics, p. 175',
      },
      {
        col1: 'Article 50 (அதிகாரப் பகிர்வு)',
        col2: 'Separation of the Judiciary from the Executive in public services',
        col3: 'TRAP: Essential pillar for rule of law and judicial independence.',
        col4: 'Std 10 Civics, p. 175',
      },
      {
        col1: 'Article 51 (சர்வதேச அமைதி)',
        col2: 'Promotion of international peace, security, and honorable relations',
        col3: 'TRAP: Basis for India\'s foreign policy and Panchsheel principles.',
        col4: 'Std 10 Civics, p. 176',
      },
    ],
    pyqTraps: [
      {
        trapEn: 'What happens in case of conflict between Fundamental Rights and DPSPs?',
        trapTa: 'அடிப்படை உரிமைகளுக்கும் அரசு நெறிமுறைக் கோட்பாடுகளுக்கும் முரண்பாடு ஏற்பட்டால் எது மேலோங்கும்?',
        solutionEn: 'In Minerva Mills case (1980), Supreme Court held that the Constitution rests on the bedrock of balance between Part III and Part IV. Ordinarily, Fundamental Rights prevail.',
        solutionTa: 'மினர்வா மில்ஸ் வழக்கில் (1980), பகுதி III மற்றும் பகுதி IV இடையேயான சமநிலையே அரசியலமைப்பின் அடித்தளம் என உச்ச நீதிமன்றம் தீர்ப்பளித்தது. பொதுவாக அடிப்படை உரிமைகளே மேலோங்கும்.',
      },
    ],
    mindMapNodes: [
      { level: 1, textEn: 'Part IV: DPSP (Articles 36–51)', textTa: 'பகுதி IV: அரசு நெறிமுறைக் கோட்பாடுகள் (36–51)' },
      { level: 2, textEn: '├─ Socialistic Principles: Art 38 (Welfare State) • Art 39 (Equitable distribution) • Art 39A (Free Legal Aid) • Art 41 • Art 42 • Art 43', textTa: '├─ சமதர்மக் கொள்கைகள்: சரத்து 38 (மக்கள் நலம்) • 39 (சம பகிர்வு) • 39A (இலவச சட்ட உதவி) • 41 • 42 • 43' },
      { level: 2, textEn: '├─ Gandhian Principles: Art 40 (Village Panchayats) • Art 43 (Cottage industries) • Art 46 (SC/ST welfare) • Art 47 (Prohibition) • Art 48 (Cattle)', textTa: '├─ காந்தியக் கொள்கைகள்: சரத்து 40 (கிராம ஊராட்சிகள்) • 43 (குடிசைத் தொழில்) • 46 (பிற்படுத்தப்பட்டோர் நலம்) • 47 (மதுவிலக்கு) • 48 (பசுவதை தடுப்பு)' },
      { level: 2, textEn: '└─ Liberal-Intellectual: Art 44 (Uniform Civil Code) • Art 45 (Early childhood) • Art 48A (Environment) • Art 50 (Judiciary separate) • Art 51 (Peace)', textTa: '└─ தாராளவாதக் கொள்கைகள்: சரத்து 44 (பொது சிவில் சட்டம்) • 45 (மழலையர் கல்வி) • 48A (சுற்றுச்சூழல்) • 50 (நீதித்துறை பிரிப்பு) • 51 (சர்வதேச அமைதி)' },
    ],
  },
];

interface PrintableRevisionSheetProps {
  onClose: () => void;
  initialTopicId?: string;
}

export const PrintableRevisionSheet: React.FC<PrintableRevisionSheetProps> = ({
  onClose,
  initialTopicId = 'fundamental-rights',
}) => {
  const { uiLanguage } = useApp();
  const isTamilUI = uiLanguage === 'ta';

  const [selectedTopicId, setSelectedTopicId] = useState(initialTopicId);
  const [copied, setCopied] = useState(false);

  const topic =
    REVISION_TOPICS.find((t) => t.id === selectedTopicId) || REVISION_TOPICS[0];

  const handlePrint = () => {
    arcadeAudio.play('click');
    window.print();
  };

  const handleCopyText = () => {
    arcadeAudio.play('click');
    const textBrief = `
=====================================================
ASPIRE1 HIGH-YIELD REVISION BRIEF [EXAM GRADE]
${topic.unitCode} — ${topic.titleEn}
${topic.titleTa}
Official Samacheer Reference: ${topic.samacheerBook}
=====================================================

1. CORE CONSTITUTIONAL PRINCIPLES:
${topic.corePrinciples.map((c) => `• ${c.title}: ${c.descriptionEn} / ${c.descriptionTa}`).join('\n')}

2. RAPID COMPARISON TABLE:
${topic.summaryTable.map((s) => `[${s.col1}] | Provision: ${s.col2} | TNPSC Trap: ${s.col3} | Ref: ${s.col4}`).join('\n')}

3. TOP FREQUENTLY ASKED PYQ TRAPS:
${topic.pyqTraps.map((p) => `Q: ${p.trapEn} (${p.trapTa})\nA: ${p.solutionEn} (${p.solutionTa})`).join('\n\n')}

Certified by Aspire1 State Exam Intelligence Engine
=====================================================
    `.trim();

    navigator.clipboard.writeText(textBrief).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn print:p-0 print:bg-white print:static"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-4xl bg-[#14131D] text-gray-100 border border-[#2D2A42] rounded-3xl p-5 sm:p-8 shadow-2xl relative my-auto print:border-none print:shadow-none print:p-0 print:bg-white print:text-black print:max-w-none">
        {/* Screen Controls Header (Hidden in Print) */}
        <div className="print:hidden flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#2C293E]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[var(--color-accent-gold,#d6a84f)]/15 border border-[var(--color-accent-gold,#d6a84f)]/30 flex items-center justify-center text-[var(--color-accent-gold,#d6a84f)]">
              <Printer size={20} />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--color-accent-gold,#d6a84f)] block">
                {isTamilUI ? 'அரசுத் தேர்வு திருப்புதல் தாள்கள்' : 'OFFICIAL 1-PAGE REVISION SHEET'}
              </span>
              <h2 className="text-base font-headline font-bold text-white">
                {isTamilUI ? 'அச்சுக்குத் தயாரான குறிப்பேடு' : 'Printable Exam Cheat Sheet (A4)'}
              </h2>
            </div>
          </div>

          {/* Topic Switcher & Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="bg-[#1C1A27] border border-[#2C293E] text-xs text-white rounded-xl px-3 py-2 outline-none focus:border-[var(--color-accent-gold,#d6a84f)] cursor-pointer"
            >
              {REVISION_TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {isTamilUI ? t.titleTa : t.titleEn}
                </option>
              ))}
            </select>

            <button
              onClick={handleCopyText}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1C1A27] border border-[#2C293E] hover:border-gray-500 text-xs text-gray-200 transition-colors cursor-pointer"
              title="Copy plain text"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--color-accent-gold,#d6a84f)] hover:bg-[#c99b42] text-black font-headline font-bold text-xs shadow-md transition-colors cursor-pointer"
            >
              <Printer size={14} />
              <span>{isTamilUI ? 'அச்சிடு / PDF சேமி' : 'Print / Save PDF'}</span>
            </button>

            <button
              onClick={onClose}
              className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl bg-[#1C1A27] border border-[#2C293E] text-gray-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* =========================================================
            PRINTABLE SHEET CANVAS (Optimized for A4 Page Layout)
            ========================================================= */}
        <div className="printable-revision-body bg-white text-black p-6 sm:p-8 rounded-2xl print:p-0 print:rounded-none">
          {/* Official Document Banner */}
          <div className="border-b-2 border-black pb-3 mb-4 flex items-center justify-between">
            <div>
              <div className="text-[10px] font-mono uppercase font-black tracking-widest text-gray-600">
                GOVERNMENT EXAMINATION REVISION BRIEF • TAMIL NADU PUBLIC SERVICE COMMISSION
              </div>
              <h1 className="text-xl sm:text-2xl font-black font-serif text-black tracking-tight mt-0.5">
                {topic.titleEn}
              </h1>
              <div className="text-sm font-bold text-gray-800 font-tamil mt-0.5">
                {topic.titleTa}
              </div>
            </div>

            <div className="text-right hidden sm:block">
              <span className="inline-block border-2 border-black px-2 py-1 text-[10px] font-mono font-black uppercase tracking-wider">
                EXAM PASS GRADE
              </span>
              <div className="text-[10px] font-mono text-gray-600 mt-1">
                {topic.unitCode}
              </div>
            </div>
          </div>

          {/* Samacheer Kalvi School Book Seal */}
          <div className="bg-gray-100 border-l-4 border-black p-2.5 mb-4 text-xs">
            <span className="font-bold">Official TNSCERT School Book Citation: </span>
            <span className="italic text-gray-800">{topic.samacheerBook}</span>
          </div>

          {/* Section 1: Concept Mind-Map Architecture */}
          <div className="mb-4">
            <h3 className="text-xs font-black uppercase font-mono tracking-wider border-b border-gray-300 pb-1 mb-2 text-gray-700">
              I. CONCEPT HIERARCHY & FLOW
            </h3>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 font-mono text-[11px] leading-relaxed">
              {topic.mindMapNodes.map((node, i) => (
                <div key={i} className="text-gray-900">
                  <span className="font-bold">{node.textEn}</span>
                  <span className="text-gray-600 font-tamil ml-2">({node.textTa})</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: High-Density Rapid Comparison Table */}
          <div className="mb-4">
            <h3 className="text-xs font-black uppercase font-mono tracking-wider border-b border-gray-300 pb-1 mb-2 text-gray-700">
              II. HIGH-YIELD PROVISIONS & TNPSC TRAP MATRIX
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-gray-300 border-collapse">
                <thead>
                  <tr className="bg-gray-200 border-b border-gray-300 font-bold">
                    <th className="p-2 border-r border-gray-300 w-1/4">Concept / Article</th>
                    <th className="p-2 border-r border-gray-300 w-1/3">Key Constitutional Provision</th>
                    <th className="p-2 border-r border-gray-300 w-1/3">TNPSC Examiner Traps</th>
                    <th className="p-2 w-20 text-center">Ref</th>
                  </tr>
                </thead>
                <tbody>
                  {topic.summaryTable.map((row, idx) => (
                    <tr
                      key={idx}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                      style={{ borderBottom: '1px solid #e5e7eb' }}
                    >
                      <td className="p-2 font-bold border-r border-gray-300 align-top">
                        {row.col1}
                      </td>
                      <td className="p-2 border-r border-gray-300 align-top text-gray-800">
                        {row.col2}
                      </td>
                      <td className="p-2 border-r border-gray-300 align-top text-red-900 font-medium">
                        {row.col3}
                      </td>
                      <td className="p-2 text-[10px] font-mono text-center align-top text-gray-600">
                        {row.col4}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 3: Top Frequently Asked PYQ Traps */}
          <div className="mb-4">
            <h3 className="text-xs font-black uppercase font-mono tracking-wider border-b border-gray-300 pb-1 mb-2 text-gray-700">
              III. COMMON EXAM HALL CONFUSIONS (DO NOT MAKE THESE MISTAKES)
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {topic.pyqTraps.map((trap, idx) => (
                <div
                  key={idx}
                  className="border border-gray-200 rounded-lg p-2.5 text-xs bg-gray-50"
                >
                  <div className="font-bold text-red-900 mb-1 flex items-center gap-1.5">
                    <AlertTriangle size={13} className="shrink-0" />
                    <span>TRAP {idx + 1}: {trap.trapEn} ({trap.trapTa})</span>
                  </div>
                  <div className="text-gray-800 pl-4 border-l-2 border-gray-400 font-serif">
                    {trap.solutionEn} — <span className="font-tamil">{trap.solutionTa}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer: Legal / Academic Authenticity Verification */}
          <div className="border-t border-gray-300 pt-3 flex items-center justify-between text-[10px] font-mono text-gray-600">
            <div>
              Generated for candidate revision • Conforms to TNSCERT & TNPSC Syllabus Standards
            </div>
            <div>
              Aspire1 Engine • 1-Page Physical Cheat Sheet
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
