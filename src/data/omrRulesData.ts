/**
 * ASPIRE1 — OFFICIAL TNPSC OMR VALUATION RULES & PENALTY ENGINE DATASET
 * 
 * Statutory repository of OMR rules, penalty markings, and compliance protocols
 * based on Sections 15 & 17 of TNPSC "Instructions to Candidates" (விண்ணப்பதாரர்களுக்கான முக்கிய அறிவுரைகள்).
 */

export interface OmrPenaltyRule {
  id: string;
  ruleNumber: string;
  titleEn: string;
  titleTa: string;
  penaltyMarks: number; // e.g. 5, 2, 0.5
  severity: 'FATAL_DISQUALIFICATION' | 'HEAVY_PENALTY' | 'MODERATE_PENALTY' | 'WARNING';
  descriptionEn: string;
  descriptionTa: string;
  officialInstructionClause: string;
  avoidanceProtocolEn: string;
  avoidanceProtocolTa: string;
  realExaminerTrapScenarioEn: string;
  realExaminerTrapScenarioTa: string;
}

export interface OmrQuizQuestion {
  id: string;
  questionEn: string;
  questionTa: string;
  options: {
    key: string;
    textEn: string;
    textTa: string;
  }[];
  correctAnswer: string;
  explanationEn: string;
  explanationTa: string;
  ruleClause: string;
}

export const TNPSC_OMR_PENALTY_RULES: OmrPenaltyRule[] = [
  {
    id: 'rule-lti-thumbprint',
    ruleNumber: 'Clause 17(f)',
    titleEn: 'Left Thumb Impression (LTI) in Box 3',
    titleTa: 'இடது கை பெருவிரல் ரேகை பதிவு (பெட்டி 3)',
    penaltyMarks: 5,
    severity: 'HEAVY_PENALTY',
    descriptionEn: 'The candidate must affix their Left Thumb Impression (LTI) in the designated space (Box 3) in the presence of the Invigilator at the end of the examination. Failure to affix, or affixing an illegible smudge that invalidates fingerprint reading, results in a mandatory deduction of 5 marks.',
    descriptionTa: 'தேர்வு முடிந்ததும் கண்காணிப்பாளர் முன்னிலையில் விடைத்தாளின் உரிய இடத்தில் (பெட்டி 3) இடது கை பெருவிரல் ரேகையை பதிக்க வேண்டும். ரேகை பதிக்கத் தவறினாலோ அல்லது ரேகை தெளிவாகத் தெரியாதவாறு மையை அசிங்கமாகத் தேய்த்தாலோ 5 மதிப்பெண்கள் கழிக்கப்படும்.',
    officialInstructionClause: 'Section 17, Clause (f) of Instructions to Candidates',
    avoidanceProtocolEn: 'Do not over-ink the thumb. Press lightly on the blue/black ink pad, test on a rough sheet in the question booklet, and place a crisp, un-smeared ridge impression inside the box. Clean hands immediately with cloth so ink does not transfer to bubbles.',
    avoidanceProtocolTa: 'அதிகமாக மை தொடுவதைத் தவிர்க்கவும். கைரேகை பலகையில் லேசாக தொட்டு, வினாத்தாளின் கரடுமுரடான பக்கத்தில் பரிசோதித்து, கோடுகளுடன் கூடிய தெளிவான ரேகையை பெட்டிக்குள் பதிக்கவும். கையில் உள்ள மையை துடைத்துவிட்டு OMR-ஐ தொடவும்.',
    realExaminerTrapScenarioEn: 'Candidate scores 165/200 (Cutoff is 162). Forgot thumb impression in rush during last 5 minutes. 5 marks deducted -> Final score 160 -> Loses appointment!',
    realExaminerTrapScenarioTa: 'தேர்வர் 165/200 மதிப்பெண் பெறுகிறார் (கட்-ஆப் 162). அவசரத்தில் கட்டைவிரல் ரேகை வைக்க மறந்துவிட்டார். 5 மதிப்பெண் குறைக்கப்பட்டு 160 ஆகி பணி வாய்ப்பை இழக்கிறார்!',
  },
  {
    id: 'rule-column-iv-count',
    ruleNumber: 'Clause 17(e)',
    titleEn: 'Column IV Total Bubble Count Mismatch (A, B, C, D, E)',
    titleTa: 'நிரல் IV-ல் விடைகளின் மொத்த எண்ணிக்கை தவறாகக் குறிப்பிடுதல்',
    penaltyMarks: 2,
    severity: 'MODERATE_PENALTY',
    descriptionEn: 'Candidates must correctly count the number of A, B, C, D, and E options shaded on Side 2, write the counts in the boxes provided in Column IV on Side 1, and shade the corresponding bubbles. If the written count does not tally with the actual shaded bubbles on Side 2, 2 marks will be deducted from the total score.',
    descriptionTa: 'பகுதி-2ல் விடையளிக்கப்பட்ட A, B, C, D மற்றும் E வட்டங்களின் எண்ணிக்கையை சரியாக எண்ணி, பகுதி-1ல் உள்ள நிரல் IV பெட்டிகளில் எழுதி அதற்கான வட்டங்களையும் நிரப்ப வேண்டும். எழுதப்பட்ட எண்ணிக்கையும் உண்மையான விடை வட்டங்களின் எண்ணிக்கையும் பொருந்தாவிட்டால் 2 மதிப்பெண்கள் குறைக்கப்படும்.',
    officialInstructionClause: 'Section 17, Clause (e) of Instructions to Candidates',
    avoidanceProtocolEn: 'Use the dedicated 15-minute buffer (1:00 PM to 1:15 PM) to count sequentially. Check: Count(A) + Count(B) + Count(C) + Count(D) + Count(E) MUST EQUAL EXACTLY 200.',
    avoidanceProtocolTa: 'தேர்வு முடிந்ததும் வழங்கப்படும் 15 நிமிட கால அவகாசத்தை (பிற்பகல் 1:00 முதல் 1:15 வரை) பயன்படுத்தி துல்லியமாக எண்ணவும். A+B+C+D+E கூட்டுத்தொகை சரியாக 200 இருக்க வேண்டும்.',
    realExaminerTrapScenarioEn: 'Candidate wrote A=42, B=48, C=50, D=35, E=24 (Total 199 instead of 200). Miscounted D. Automated scanning detected mismatch -> 2 marks penalty.',
    realExaminerTrapScenarioTa: 'தேர்வர் A=42, B=48, C=50, D=35, E=24 என எழுதினார் (கூட்டுத்தொகை 199, 200 வரவில்லை). கணினி ஸ்கேனிங்கில் பிழை கண்டறியப்பட்டு 2 மதிப்பெண் குறைக்கப்பட்டது.',
  },
  {
    id: 'rule-option-e-unshaded',
    ruleNumber: 'Clause 17(c)',
    titleEn: 'Mandatory Option "E" Shading for Unattempted Questions',
    titleTa: 'விடை தெரியாத வினாக்களுக்கு "E" வட்டத்தை கட்டாயம் நிரப்புதல்',
    penaltyMarks: 2,
    severity: 'MODERATE_PENALTY',
    descriptionEn: 'If a candidate does not know the answer to a question, they MUST shade bubble "E" ("விடை தெரியவில்லை / Answer not known"). If any question is left completely unshaded (neither A, B, C, D nor E), 2 marks will be deducted from the candidate’s overall score.',
    descriptionTa: 'ஒரு வினாவிற்கு விடை தெரியவில்லை என்றால் தேர்வர் கட்டாயம் "E" (விடை தெரியவில்லை) வட்டத்தை நிரப்ப வேண்டும். எந்த வட்டமுமே நிரப்பப்படாமல் ஒரு கேள்வி விடப்பட்டால் மொத்த மதிப்பெண்ணில் 2 மதிப்பெண்கள் குறைக்கப்படும்.',
    officialInstructionClause: 'Section 17, Clause (c) of Instructions to Candidates',
    avoidanceProtocolEn: 'Scan through all 200 questions during the last 15 minutes before 1:00 PM. Ensure every single question from 1 to 200 has exactly one bubble shaded. Never leave any question blank.',
    avoidanceProtocolTa: 'மதியம் 1:00 மணிக்கு முன்பாக 1 முதல் 200 வரை உள்ள அனைத்து வினாக்களிலும் ஏதேனும் ஒரு வட்டம் (A, B, C, D அல்லது E) நிரப்பப்பட்டுள்ளதா என்பதை உறுதி செய்யவும். எக்காரணம் கொண்டும் எந்தக் கேள்வியையும் காலியாக விடக்கூடாது.',
    realExaminerTrapScenarioEn: 'Candidate skipped Q.142 and Q.178 intending to revisit, but ran out of time and left them blank without shading E. Result: 2 marks deducted.',
    realExaminerTrapScenarioTa: 'தேர்வர் கேள்வி 142 மற்றும் 178-ஐ பிறகு பார்க்கலாம் என விட்டுவிட்டார். நேரம் முடிந்து E வட்டமும் நிரப்பாமல் விட்டதால் 2 மதிப்பெண் அபராதம் விதிக்கப்பட்டது.',
  },
  {
    id: 'rule-pen-ink-color',
    ruleNumber: 'Clause 15(a)',
    titleEn: 'Wrong Pen / Ink Specification (Blue Pen / Pencil / Gel Pen)',
    titleTa: 'தவறான பேனா / மை பயன்பாடு (நீல நிற பேனா, பென்சில், ஜெல் பேனா)',
    penaltyMarks: 5,
    severity: 'FATAL_DISQUALIFICATION',
    descriptionEn: 'Candidates must use only a BLACK BALLPOINT PEN for shading bubbles and writing information on the OMR sheet. Use of Blue Ballpoint Pen, Fountain Pen, Gel Pen, Sketch Pen, or Pencil is strictly prohibited and attracts a 5-mark penalty or complete OMR invalidation by optical scanners.',
    descriptionTa: 'OMR விடைத்தாளில் விவரங்களை எழுதவும் வட்டங்களை நிரப்பவும் கருப்பு நிற பந்துமுனைப் பேனா (Black Ballpoint Pen) மட்டுமே பயன்படுத்த வேண்டும். நீல நிற பேனா, பென்சில் அல்லது ஜெல் பேனா பயன்படுத்தினால் 5 மதிப்பெண் குறைக்கப்படும் அல்லது விடைத்தாள் செல்லாததாகிவிடும்.',
    officialInstructionClause: 'Section 15, Clause (a) of Instructions to Candidates',
    avoidanceProtocolEn: 'Carry at least 3 identical Black Ballpoint pens with bold 0.7mm or 1.0mm tips for fast, opaque bubble filling. Never borrow or use a blue pen under any circumstances.',
    avoidanceProtocolTa: 'குறைந்தது 3 தரமான கருப்பு நிற பால்பாயிண்ட் பேனாக்களை (0.7mm அல்லது 1.0mm முனை) எடுத்துச் செல்லவும். தேர்வு அறையில் நீல நிற பேனாவை ஒருபோதும் தொடக்கூடாது.',
    realExaminerTrapScenarioEn: 'Candidate started exam with black pen; ink ran out at Q.170. Borrowed neighbor’s blue pen for remaining 30 questions. Result: Optical scanner flagged color disparity -> 5 marks deducted.',
    realExaminerTrapScenarioTa: 'தேர்வர் கருப்பு பேனாவில் தொடங்கி 170-வது கேள்வியில் மை தீர்ந்துவிட்டது. அருகில் இருந்தவரிடம் நீல பேனா வாங்கி மீதி கேள்விகளை எழுதினார். ஸ்கேனர் வேறுபாட்டைக் காட்டி 5 மதிப்பெண் கழித்தது.',
  },
  {
    id: 'rule-stray-markings',
    ruleNumber: 'Clause 17(h)',
    titleEn: 'Stray Markings, Calculations, or Roll Number in Unauthorized Areas',
    titleTa: 'அனுமதிக்கப்படாத இடங்களில் கிறுக்குதல், கணக்கீடுகள் செய்தல்',
    penaltyMarks: 2,
    severity: 'MODERATE_PENALTY',
    descriptionEn: 'Rough work, mathematical scratchings, or religious symbols (Om, Cross, Crescent) must NEVER be made on the OMR answer sheet. Rough work must only be done in the designated space provided at the end of the Question Booklet. Stray markings near barcodes or timing tracks lead to a 2-mark deduction.',
    descriptionTa: 'OMR தாளில் எந்த இடத்திலும் ரஃப் ஒர்க் (கணக்கீடுகள்), தேவையில்லாத கிறுக்கல்கள் அல்லது மதச் சின்னங்களை வரையக் கூடாது. வினாத்தாளின் கடைசிப் பக்கத்தில் மட்டுமே கணக்கீடுகள் செய்ய வேண்டும். OMR பார்கோடு அருகே கிறுக்கினால் 2 மதிப்பெண் கழிக்கப்படும்.',
    officialInstructionClause: 'Section 17, Clause (h) of Instructions to Candidates',
    avoidanceProtocolEn: 'Treat the OMR sheet as sacred statutory property. Rest your hands without touching the barcode margins, and keep the question booklet folded away from the OMR sheet.',
    avoidanceProtocolTa: 'OMR விடைத்தாளை மிகவும் கவனமாக கையாளவும். பார்கோடு மற்றும் சென்சார் கோடுகளில் பேனா மை படாமல் வினாத்தாளின் கரடுமுரடான பக்கத்தில் மட்டுமே கணக்குகளைப் போடவும்.',
    realExaminerTrapScenarioEn: 'Candidate multiplied 15 x 24 on the white border of the OMR sheet next to Q.50. Barcode sensor read it as noise -> 2 marks penalty.',
    realExaminerTrapScenarioTa: 'தேர்வர் கேள்வி 50-ன் ஓரத்தில் 15 x 24 என பெருக்கல் கணக்குப் போட்டார். கணினி ஸ்கேனர் அதை அசுத்தமாகக் கருதி 2 மதிப்பெண் அபராதம் விதித்தது.',
  },
  {
    id: 'rule-buffer-time-15min',
    ruleNumber: 'Clause 17(j)',
    titleEn: '15-Minute Dedicated Post-Exam Counting Buffer (1:00 PM – 1:15 PM)',
    titleTa: 'தேர்வுக்குப் பிந்தைய 15 நிமிட கட்டாய சரிபார்ப்பு நேரம் (பிற்பகல் 1:00 – 1:15)',
    penaltyMarks: 0,
    severity: 'FATAL_DISQUALIFICATION',
    descriptionEn: 'The examination takes place from 9:30 AM to 12:30 PM (or 10:00 AM to 1:00 PM). An extra 15 minutes is strictly allocated exclusively for counting and bubbling the total number of answers in Column IV and affixing signatures and thumb impressions. No candidate is allowed to leave the examination hall before 1:15 PM.',
    descriptionTa: 'தேர்வு முடிந்த பிறகு OMR பகுதி 1-ல் A, B, C, D, E எண்ணிக்கையைக் கணக்கிட்டு எழுதவும், கைரேகை வைக்கவும் பிரத்யேகமாக 15 நிமிடங்கள் கூடுதலாக வழங்கப்படுகிறது. எக்காரணம் கொண்டும் பிற்பகல் 1:15 மணி வரை எந்தத் தேர்வரும் தேர்வு அறையை விட்டு வெளியேற அனுமதிக்கப்பட மாட்டார்கள்.',
    officialInstructionClause: 'Section 17, Clause (j) of Instructions to Candidates',
    avoidanceProtocolEn: 'Stop answering the moment the 1:00 PM bell rings. Utilize the entire 15 minutes systematically: count A, write and bubble; count B, write and bubble; verify total is 200; affix thumbprint with invigilator.',
    avoidanceProtocolTa: 'பிற்பகல் 1:00 மணி மணி ஒலித்தவுடன் விடையளிப்பதை நிறுத்தவும். அடுத்த 15 நிமிடங்களை முழுமையாகப் பயன்படுத்தி A, B, C, D, E-ஐ எண்ணி, கூட்டி 200 வருவதை உறுதி செய்து ரேகை பதிக்கவும்.',
    realExaminerTrapScenarioEn: 'Candidate attempted to continue bubbling answers at 1:05 PM during the buffer period. Invigilator seized OMR and reported candidate for malpractice.',
    realExaminerTrapScenarioTa: 'தேர்வர் 1:05 மணிக்கு கூடுதல் நேரத்தில் கேள்விகளுக்கு விடையளிக்க முயன்றார். கண்காணிப்பாளர் அதை விதிமீறலாகக் குறித்துக் கொண்டார்.',
  },
];

export const OMR_COMPLIANCE_QUIZ: OmrQuizQuestion[] = [
  {
    id: 'omr-q1',
    questionEn: 'What is the penalty deduction if a candidate fails to affix their Left Thumb Impression (LTI) in the specified box on the TNPSC OMR sheet?',
    questionTa: 'TNPSC OMR விடைத்தாளில் இடது கை பெருவிரல் ரேகையை பதிக்கத் தவறினால் குறைக்கப்படும் அபராத மதிப்பெண் எவ்வளவு?',
    options: [
      { key: 'A', textEn: '5 Marks deduction', textTa: '5 மதிப்பெண்கள் கழித்தல்' },
      { key: 'B', textEn: '2 Marks deduction', textTa: '2 மதிப்பெண்கள் கழித்தல்' },
      { key: 'C', textEn: '1 Mark deduction', textTa: '1 மதிப்பெண் கழித்தல்' },
      { key: 'D', textEn: 'No penalty', textTa: 'அபராதம் கிடையாது' },
    ],
    correctAnswer: 'A',
    explanationEn: 'According to Section 17 Clause (f) of TNPSC Instructions to Candidates, non-affixation or improper smudging of Left Thumb Impression leads to a mandatory deduction of 5 marks.',
    explanationTa: 'டிஎன்பிஎஸ்சி விதி 17(f)-ன் படி, இடது பெருவிரல் ரேகை பதிக்கப்படாவிட்டால் மொத்த மதிப்பெண்ணில் 5 மதிப்பெண்கள் குறைக்கப்படும்.',
    ruleClause: 'Clause 17(f)',
  },
  {
    id: 'omr-q2',
    questionEn: 'If a candidate leaves 3 questions completely unshaded (neither A, B, C, D nor E), what is the statutory penalty deduction?',
    questionTa: 'ஒரு தேர்வர் 3 வினாக்களுக்கு எந்த வட்டத்தையும் (A, B, C, D அல்லது E) நிரப்பாமல் காலியாக விட்டால் கழிக்கப்படும் மதிப்பெண் எவ்வளவு?',
    options: [
      { key: 'A', textEn: '2 Marks deduction', textTa: '2 மதிப்பெண்கள் கழித்தல்' },
      { key: 'B', textEn: '0.5 Mark deduction', textTa: '0.5 மதிப்பெண் கழித்தல்' },
      { key: 'C', textEn: '5 Marks deduction', textTa: '5 மதிப்பெண்கள் கழித்தல்' },
      { key: 'D', textEn: 'Zero deduction', textTa: 'மதிப்பெண் குறைக்கப்படாது' },
    ],
    correctAnswer: 'A',
    explanationEn: 'Section 17 Clause (c) dictates that failure to shade option "E" for unattempted questions results in a deduction of 2 marks.',
    explanationTa: 'விடை தெரியாத வினாக்களுக்கு E வட்டத்தில் நிரப்பாமல் காலியாக விட்டால் 2 மதிப்பெண்கள் கழிக்கப்படும்.',
    ruleClause: 'Clause 17(c)',
  },
  {
    id: 'omr-q3',
    questionEn: 'Which type of pen is officially permitted by TNPSC for writing and bubbling on the OMR answer sheet?',
    questionTa: 'TNPSC OMR விடைத்தாளில் எழுதவும் வட்டங்களை நிரப்பவும் அதிகாரப்பூர்வமாக அனுமதிக்கப்பட்ட பேனா எது?',
    options: [
      { key: 'A', textEn: 'Black Ballpoint Pen only', textTa: 'கருப்பு நிற பந்துமுனைப் பேனா (Black Ballpoint Pen) மட்டுமே' },
      { key: 'B', textEn: 'Blue or Black Ballpoint Pen', textTa: 'நீலம் அல்லது கருப்பு பந்துமுனைப் பேனா' },
      { key: 'C', textEn: 'Black Gel Pen with fine tip', textTa: 'கருப்பு நிற ஜெல் பேனா' },
      { key: 'D', textEn: 'HB Pencil', textTa: 'HB பென்சில்' },
    ],
    correctAnswer: 'A',
    explanationEn: 'Only Black Ballpoint Pen is permitted. Blue ink, gel pens, and pencils are strictly prohibited and attract 5 marks deduction or rejection.',
    explanationTa: 'கருப்பு நிற பால்பாயிண்ட் பேனா மட்டுமே அனுமதிக்கப்பட்டுள்ளது. நீல நிறம் அல்லது ஜெல் பேனா பயன்படுத்தினால் 5 மதிப்பெண் கழிக்கப்படும்.',
    ruleClause: 'Clause 15(a)',
  },
  {
    id: 'omr-q4',
    questionEn: 'What is the sum of total counts of A + B + C + D + E in Column IV on Side 1 of a standard 200-question TNPSC Prelims OMR sheet?',
    questionTa: '200 வினாக்கள் கொண்ட வழக்கமான TNPSC OMR தாளின் நிரல் IV-ல் A + B + C + D + E ஆகியவற்றின் மொத்தக் கூடுதல் எவ்வளவு இருக்க வேண்டும்?',
    options: [
      { key: 'A', textEn: 'Exactly 200', textTa: 'சரியாக 200' },
      { key: 'B', textEn: '100', textTa: '100' },
      { key: 'C', textEn: '150', textTa: '150' },
      { key: 'D', textEn: 'Number of attended questions only', textTa: 'விடையளித்த கேள்விகளின் எண்ணிக்கை மட்டும்' },
    ],
    correctAnswer: 'A',
    explanationEn: 'Every question has one bubble (either A, B, C, D or E for unattempted). Hence, the sum of counts of A+B+C+D+E must always equal exactly 200.',
    explanationTa: 'ஒவ்வொரு கேள்விக்கும் A, B, C, D அல்லது தெரியாவிட்டால் E நிரப்பப்படுவதால், அனைத்தின் கூடுதல் சரியாக 200 இருக்க வேண்டும்.',
    ruleClause: 'Clause 17(e)',
  },
];
